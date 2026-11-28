import { PARTS, QUESTIONS, QUESTION_BY_ID } from "./data/questions.js";
import { scoreAssessment } from "./data/scoring.js";
import { renderReport, summaryText, esc, safeHttp } from "./report.js";
import {
  PAUSE_LINES,
  PRACTICES,
  dateKey,
  streakCount,
  bestStreak,
  recentDays,
  weekdayLetter,
  noteForDate,
  planDayNumber,
  planPhase,
} from "./data/stickiness.js";
import { plate, livingPath, sunMark } from "./art.js";

const KEY = "activate-your-next-capacity-v1";
const BOOKING_URL = "";
const SHEET_ENDPOINT = "https://script.google.com/a/macros/caremichigan.com/s/AKfycbyauAr5i8kOoxm0yWaA8FJ7o5uRB8U5jsMvcAwNqA1kjxuGG87updcXmHEC-DuYNSzD/exec";
const HONORS = [3, 7, 14, 21, 30];

const main = document.getElementById("main");
const progress = document.getElementById("progress");
const live = document.getElementById("live");
let state = load();
let focusKey = "";
let buildTimer = 0;
let sharePayload = null;

function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function fresh() {
  return {
    v: 1,
    name: "",
    email: "",
    sentScores: {},
    answers: {},
    screen: "home",
    part: 0,
    pauseAfter: 0,
    milestoneKind: 0,
    attemptId: makeId(),
    completedAt: null,
    history: [],
    checks: {},
    streakDates: [],
    bestStreak: 0,
    milestones: {},
    archive: null,
    streakHonors: {},
  };
}

function countAnswers(answers) {
  return QUESTIONS.filter((question) => Number.isInteger(answers[question.id])).length;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return fresh();
    return hydrate(data);
  } catch {
    return fresh();
  }
}

function hydrate(data) {
  const next = fresh();
  next.name = typeof data.name === "string" ? data.name.slice(0, 40) : "";
  next.email = cleanEmail(data.email);
  next.sentScores = data.sentScores && typeof data.sentScores === "object" ? data.sentScores : {};
  next.screen = data.screen || "home";
  next.part = Number.isInteger(data.part) ? data.part : 0;
  next.pauseAfter = Number.isInteger(data.pauseAfter) ? data.pauseAfter : 0;
  next.milestoneKind = data.milestoneKind || 0;
  next.attemptId = data.attemptId || next.attemptId;
  next.completedAt = data.completedAt || null;
  next.history = Array.isArray(data.history) ? data.history.slice(-12) : [];
  next.checks = data.checks && typeof data.checks === "object" ? data.checks : {};
  next.streakDates = Array.isArray(data.streakDates) ? data.streakDates : [];
  next.bestStreak = data.bestStreak || 0;
  next.milestones = data.milestones || {};
  next.archive = data.archive || null;
  next.streakHonors = data.streakHonors || {};
  for (const [id, index] of Object.entries(data.answers || {})) {
    const question = QUESTION_BY_ID.get(Number(id));
    if (!question) continue;
    if (Number.isInteger(index) && index >= 0 && index < question.options.length) {
      next.answers[question.id] = index;
    }
  }
  const known = ["home", "part", "pause", "milestone", "building", "report", "book", "practice"];
  if (!known.includes(next.screen)) next.screen = "home";
  if (next.screen === "building") next.screen = countAnswers(next.answers) === 100 ? "report" : "home";
  if (next.screen === "report" && countAnswers(next.answers) !== 100) next.screen = "home";
  return next;
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    announce("This browser is not keeping a copy. Stay with it until you finish if you can.");
  }
}

function announce(message) {
  live.textContent = "";
  window.setTimeout(() => {
    live.textContent = message;
  }, 30);
}

function todayKey() {
  return dateKey(new Date());
}

function markToday() {
  const key = todayKey();
  if (!state.streakDates.includes(key)) state.streakDates.push(key);
  const best = bestStreak(state.streakDates);
  if (best > state.bestStreak) state.bestStreak = best;
}

function partQuestions(index) {
  return QUESTIONS.filter((question) => question.part === index + 1);
}

function partReady(index) {
  return partQuestions(index).every((question) => Number.isInteger(state.answers[question.id]));
}

function partStatus(index) {
  if (partReady(index)) return "done";
  const earlierOpen = Array.from({ length: index }, (_, cursor) => cursor).every(partReady);
  return earlierOpen ? "current" : "locked";
}

function firstGap() {
  const index = PARTS.findIndex((_, cursor) => !partReady(cursor));
  return index === -1 ? 0 : index;
}

function allAnswered() {
  return countAnswers(state.answers) === 100;
}

function cleanName(value) {
  return value.replace(/[\u0000-\u001F]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
}

function cleanEmail(value) {
  const email = String(value || "").trim().slice(0, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "";
  return email;
}

function emailField() {
  return `<label class="name-field"><span>Email</span>
      <input id="email" type="email" maxlength="120" autocomplete="email" inputmode="email" spellcheck="false" required>
    </label>
    <p class="quiet">Your answers stay on this device. Your email is kept with your Capacity for Change number.</p>`;
}

function takeEmail() {
  const input = document.getElementById("email");
  if (!input) return state.email;
  const email = cleanEmail(input.value);
  if (email) state.email = email;
  return state.email && cleanEmail(state.email) ? state.email : "";
}

function requireEmail() {
  if (takeEmail()) return true;
  const input = document.getElementById("email");
  announce("Add an email address so your number can be saved.");
  if (input) input.focus();
  return false;
}

function recordScore(result) {
  const endpoint = safeHttp(SHEET_ENDPOINT);
  if (!endpoint || !state.email || !result) return;
  const key = `${state.attemptId}|${state.email}|${result.cciRounded}`;
  if (state.sentScores[key]) return;
  state.sentScores[key] = true;
  save();
  const body = JSON.stringify({
    email: state.email,
    score: result.cciRounded,
    label: result.cciLabel,
    at: new Date().toISOString(),
  });
  fetch(endpoint, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body,
  }).catch(() => {
    delete state.sentScores[key];
    save();
  });
}

function formatDate(ms) {
  return new Date(ms || Date.now()).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function currentResult() {
  if (!allAnswered()) return null;
  return scoreAssessment(state.answers, { name: state.name });
}

function remember(result) {
  if (!state.completedAt || !result) return;
  const summary = {
    attemptId: state.attemptId,
    completedAt: state.completedAt,
    cci: result.cciRounded,
    label: result.cciLabel,
    gift: result.topTag ? result.topTag.report : "",
    path: result.strongest,
  };
  const index = state.history.findIndex((item) => item.attemptId === state.attemptId);
  if (index >= 0) state.history[index] = summary;
  else state.history.push(summary);
  state.history = state.history.slice(-12);
}

function previousSummary() {
  const others = state.history.filter((item) => item.attemptId !== state.attemptId);
  return others.length ? others[others.length - 1] : null;
}

function archiveCurrent() {
  if (!countAnswers(state.answers)) return;
  state.archive = {
    answers: { ...state.answers },
    name: state.name,
    completedAt: state.completedAt,
    attemptId: state.attemptId,
    checks: state.checks[state.attemptId] || {},
  };
}

function go(screen, extra = {}) {
  clearTimeout(buildTimer);
  Object.assign(state, extra, { screen });
  save();
  render();
}

function renderStreak() {
  const chip = document.getElementById("streak-chip");
  const count = streakCount(state.streakDates, todayKey());
  const label = count ? `${count}-day streak` : state.bestStreak ? "Streak paused" : "Day streak";
  chip.innerHTML = `<span class="sun">${sunMark()}</span><span>${label}</span>`;
}

function renderProgress() {
  const count = countAnswers(state.answers);
  const show = state.screen !== "home" && state.screen !== "practice" && state.screen !== "book";
  progress.hidden = !show;
  if (!show) return;
  let title = `${count} of 100`;
  if (state.screen === "part") {
    const part = PARTS[state.part];
    title = `Part ${part.id} of 14: ${part.name}`;
  } else if (state.screen === "pause") {
    const part = PARTS[state.pauseAfter];
    title = `Part ${part.id} of 14 saved`;
  } else if (state.screen === "report") {
    title = "Your Next Roadmap";
  } else if (state.screen === "milestone") {
    title = `${state.milestoneKind} of 100`;
  } else if (state.screen === "building") {
    title = "Building your roadmap";
  }
  progress.innerHTML = `<p class="progress-label">${esc(title)} · ${count} of 100</p>
    <div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${count}" aria-label="${esc(title)}">
      <span style="width:${count}%"></span>
    </div>
    ${count ? `<p class="quiet">Saved on this device</p>` : ""}`;
}

function weekHtml() {
  const days = recentDays(todayKey());
  const have = new Set(state.streakDates);
  return `<ol class="week" aria-label="This week">${days
    .map((key) => `<li class="${have.has(key) ? "on" : ""}"><span>${weekdayLetter(key)}</span></li>`)
    .join("")}</ol>`;
}

function stonesHtml() {
  return `<ol class="stones no-print" aria-hidden="true">${PARTS.map((part, index) => {
    return `<li class="${partStatus(index)}"><span>${part.id}</span></li>`;
  }).join("")}</ol>`;
}

function trailHtml() {
  return `<ol class="trail">${PARTS.map((part, index) => {
    const status = partStatus(index);
    const label = `${part.id}. ${part.name}`;
    if (status === "locked") return `<li class="locked"><span>${esc(label)}</span></li>`;
    return `<li class="${status}"><button type="button" data-action="trail" data-part="${index}">${esc(label)}</button></li>`;
  }).join("")}</ol>`;
}

function practiceText(result) {
  if (!result) return PRACTICES.DEFAULT;
  const area = result.improve[0];
  if (area && PRACTICES[area.code]) return PRACTICES[area.code].replaceAll("{service}", result.names.service.toLowerCase());
  return PRACTICES.GIFT;
}

function honorHtml() {
  const count = streakCount(state.streakDates, todayKey());
  if (!HONORS.includes(count) || state.streakHonors[count]) return "";
  return `<aside class="callout">
    <p><strong>${count} days in a row.</strong> That is a real rhythm, not a performance.</p>
    <button class="text-btn" type="button" data-share="streak">Save this moment</button>
    <button class="text-btn" type="button" data-action="dismiss-honor" data-honor="${count}">Keep going</button>
  </aside>`;
}

function isFresh() {
  return countAnswers(state.answers) === 0 && !state.completedAt && !state.history.length && !state.archive && !state.streakDates.length;
}

function homeScreen() {
  const note = noteForDate(new Date());
  const count = streakCount(state.streakDates, todayKey());
  if (isFresh()) {
    return `${plate("art/dawn-path.jpg", "A person walking a dirt path through green hills toward the sunrise.", "The next season starts with one honest step.")}
      ${livingPath(0)}
      <h1>ActivateYourNext</h1>
      <p class="deck">100-Question Capacity for Change Assessment</p>
      <p>This is a 100-question look at your capacity for change, for the years when a traditional job no longer fits the whole of you.</p>
      <p>It takes about 25 to 35 minutes. Every answer is a choice. You leave with Your Next Roadmap: 3 industries, 3 ways to earn, and 3 services, plus a 30/60/90-day plan.</p>
      <h2>Three ground rules</h2>
      <ol class="rules">
        <li>There are no wrong answers. Answer as you are today, not as you wish you were.</li>
        <li>Your first honest answer is usually the right one.</li>
        <li>Your answers stay on your device. Your email is kept with your Capacity for Change number.</li>
      </ol>
      <label class="name-field"><span>First name, if you want it on your roadmap</span>
        <input id="name" type="text" maxlength="40" autocomplete="given-name" spellcheck="false">
      </label>
      ${emailField()}
      <div class="actions"><button class="btn" type="button" data-action="begin">Begin</button></div>
      ${stonesHtml()}
      <p class="quiet">Fourteen short parts. Finish today, or take one part a day. Your place is saved on this device. A new note is here each morning.</p>
      <section class="note-card">
        <p class="eyebrow">Today's note</p>
        <p class="note-line">${esc(note)}</p>
        <button class="text-btn" type="button" data-action="practice">Open today's note</button>
      </section>`;
  }

  const done = allAnswered();
  const left = 100 - countAnswers(state.answers);
  const minutes = Math.max(1, Math.round(left * 0.3));
  const resume = done
    ? "Your roadmap is ready."
    : `Part ${firstGap() + 1} is waiting. About ${minutes} minute${minutes === 1 ? "" : "s"} if you keep a steady pace.`;
  return `${plate("art/dawn-path.jpg", "A person walking a dirt path through green hills toward the sunrise.", "Your place on the path is still here.")}
    ${livingPath(countAnswers(state.answers) / 100)}
    <h1 id="greet"></h1>
    <p>${esc(resume)}</p>
    ${emailField()}
    ${weekHtml()}
    ${stonesHtml()}
    <p class="quiet">${count ? `${count} day${count === 1 ? "" : "s"} in a row.` : "Show up today and the count begins again."} Best: ${state.bestStreak || 0}.</p>
    ${honorHtml()}
    <div class="actions">
      ${done ? `<button class="btn" type="button" data-action="roadmap">Open my roadmap</button>` : `<button class="btn" type="button" data-action="continue">Continue</button>`}
      <button class="btn secondary" type="button" data-action="practice">Today's note</button>
    </div>
    ${trailHtml()}
    <details>
      <summary>The three ground rules</summary>
      <ol class="rules">
        <li>There are no wrong answers. Answer as you are today, not as you wish you were.</li>
        <li>Your first honest answer is usually the right one.</li>
        <li>Your answers stay on your device. Your email is kept with your Capacity for Change number.</li>
      </ol>
    </details>
    <p class="quiet">On a phone: Share, then Add to Home Screen, so tomorrow's note is one tap away.</p>
    ${state.archive && countAnswers(state.answers) === 0 ? `<button class="text-btn" type="button" data-action="restore">Restore my last roadmap</button>` : ""}
    <button class="text-btn" type="button" data-action="start-over">Start over</button>`;
}

function partScreen() {
  const part = PARTS[state.part];
  const questions = partQuestions(state.part).map((question) => {
    const options = question.options
      .map((option, index) => `<option value="${index}">${esc(option.label)}</option>`)
      .join("");
    return `<div class="question">
      <label for="q-${question.id}">${question.id}. ${esc(question.text)}</label>
      <select id="q-${question.id}" data-qid="${question.id}" autocomplete="off">
        <option value="">Choose one</option>
        ${options}
      </select>
    </div>`;
  }).join("");
  const ready = partReady(state.part);
  return `${livingPath(countAnswers(state.answers) / 100)}
    <p class="eyebrow">Part ${part.id} of 14</p>
    <h1>${esc(part.name)}</h1>
    <form data-part-form>
      ${questions}
      <div class="actions">
        <button class="btn secondary" type="button" data-action="back">Back</button>
        <button class="btn" type="submit" data-next ${ready ? "" : "disabled"}>Next</button>
      </div>
    </form>
    <button class="text-btn" type="button" data-action="stop">Save and stop</button>
    <button class="text-btn" type="button" data-action="start-over">Start over</button>`;
}

function pauseScreen() {
  const part = PARTS[state.pauseAfter];
  const lineIndex = part.id <= 11 ? part.id - 1 : 12;
  const next = PARTS[Math.min(state.pauseAfter + 1, PARTS.length - 1)];
  return `${plate("art/evening-lantern.jpg", "A lit lantern on a wooden table beside a blank page.", "Leave the light on. Tomorrow is a fine time to continue.")}
    ${livingPath(countAnswers(state.answers) / 100)}
    <p class="eyebrow">Part ${part.id} saved · ${countAnswers(state.answers)} of 100</p>
    <h1>${esc(PAUSE_LINES[lineIndex])}</h1>
    <p>Your place is saved on this device. You can close this and come back, or keep going now.</p>
    <aside class="return-card">
      <p class="eyebrow">Come back tomorrow</p>
      <p>Part ${next.id}, ${esc(next.name)}, will be waiting. A new note arrives each morning, and every answer stays on this device.</p>
      <button class="btn secondary" type="button" data-share="kept">Save this moment</button>
    </aside>
    <div class="actions">
      <button class="btn secondary" type="button" data-action="back">Back</button>
      <button class="btn" type="button" data-action="continue">Keep going</button>
    </div>
    <button class="text-btn" type="button" data-action="stop">Stop for today</button>`;
}

function milestoneScreen() {
  const kind = state.milestoneKind;
  const title = kind === 90 ? "Ten questions to your roadmap." : "Halfway there.";
  const sub = kind === 90 ? PAUSE_LINES[11] : PAUSE_LINES[13];
  const caption = kind === 90 ? "Ten questions left. The door is close." : "Halfway is a place, not a delay.";
  return `${plate("art/open-compass.jpg", "An open brass compass on a hand-drawn map.", caption)}
    ${livingPath(kind / 100)}
    <p class="eyebrow">${kind} of 100</p>
    <h1>${esc(title)}</h1>
    <p class="note-line">${esc(sub)}</p>
    <button class="btn secondary" type="button" data-share="${kind === 90 ? "ninety" : "halfway"}">Save this moment</button>
    <div class="actions">
      <button class="btn secondary" type="button" data-action="back">Back</button>
      <button class="btn" type="button" data-action="continue">Continue</button>
    </div>`;
}

function buildingScreen() {
  return `${plate("art/open-door.jpg", "An open wooden door with morning light and a path beyond.", "Your answers are becoming a path.")}
    <p class="eyebrow">100 of 100</p>
    <h1>Building your roadmap</h1>
    <p>Putting your answers in order.</p>
    <div class="build-bar" aria-hidden="true"><span></span></div>
    <div class="actions"><button class="btn secondary" type="button" data-action="back">Back</button></div>`;
}

function reportScreen() {
  const result = currentResult();
  if (!result) return homeScreen();
  if (!state.completedAt) state.completedAt = Date.now();
  remember(result);
  save();
  recordScore(result);
  const previous = previousSummary();
  const planDay = state.completedAt ? planDayNumber(state.completedAt, new Date()) : null;
  const phase = planDay ? planPhase(planDay) : null;
  const arrival = `${plate("art/open-door.jpg", "An open wooden door with morning light and a path beyond.", "This roadmap is yours to keep, print, or share.")}${livingPath(1)}`;
  const ask = state.email ? "" : `<form class="return-card no-print" data-email-form>
      <p class="eyebrow">Your number</p>
      <p>Add your email so this Capacity for Change number can be saved.</p>
      ${emailField()}
      <button class="btn" type="submit">Save my email with my number</button>
    </form>`;
  return arrival + ask + renderReport(result, {
    dateLabel: formatDate(state.completedAt),
    planDay,
    phaseId: phase && phase.id !== "beyond" ? phase.id : planDay > 90 ? "beyond" : "",
    previous: previous ? { cci: previous.cci, label: previous.label } : null,
    checks: state.checks[state.attemptId] || {},
    bookingUrl: BOOKING_URL,
  }) + `<p class="no-print"><button class="text-btn" type="button" data-action="back">Back to the questions</button></p>`;
}

function practiceScreen() {
  const result = currentResult();
  const note = noteForDate(new Date());
  const showed = state.streakDates.includes(todayKey());
  const body = result
    ? `<h2>${esc(result.improve[0] ? result.improve[0].name : "Use your gift")}</h2><p>${esc(practiceText(result))}</p>`
    : `<p>Answer the next part. That is enough for today.</p>
       <button class="btn" type="button" data-action="continue">Continue the assessment</button>`;
  return `${plate("art/evening-lantern.jpg", "A lit lantern on a wooden table beside a blank page.", "One small faithfulness is enough for today.")}
    <p class="eyebrow">Today's note</p>
    <h1 class="note-line">${esc(note)}</h1>
    ${body}
    <div class="actions">
      <button class="btn" type="button" data-action="showed-up" ${showed ? "disabled" : ""}>${showed ? "You showed up today" : "I showed up today"}</button>
      <button class="btn secondary" type="button" data-action="home">Back home</button>
    </div>`;
}

function bookScreen() {
  const result = currentResult();
  if (!result || result.cciRounded < 75) {
    return `<h1>Your roadmap is the next step</h1>
      <p>Your answers are saved on this device. The roadmap is yours to use, print, and return to.</p>
      <button class="btn" type="button" data-action="continue">Back to my roadmap</button>`;
  }
  return `${plate("art/evening-lantern.jpg", "A lit lantern on a wooden table beside a blank page.", "Bring your number, your path, and one real question.")}
    <h1>A free 15-minute conversation</h1>
    <p>Bring three things: your Capacity for Change number, the path at the top of your roadmap, and one question you actually want answered.</p>
    <p>Your answers stay on this device, so have this page open when you talk. Copying the summary only places it on your clipboard.</p>
    <div class="actions">
      <button class="btn" type="button" data-action="copy-summary">Copy my summary</button>
      <button class="btn secondary" type="button" data-action="back">Back to the roadmap</button>
    </div>
    <textarea id="summary-box" readonly hidden></textarea>`;
}

function renderScreen() {
  document.body.classList.toggle("wide", state.screen === "report");
  const screens = {
    home: homeScreen,
    part: partScreen,
    pause: pauseScreen,
    milestone: milestoneScreen,
    building: buildingScreen,
    report: reportScreen,
    practice: practiceScreen,
    book: bookScreen,
  };
  main.innerHTML = (screens[state.screen] || homeScreen)();
  const name = document.getElementById("name");
  if (name) name.value = state.name;
  const email = document.getElementById("email");
  if (email && state.email) email.value = state.email;
  const greet = document.getElementById("greet");
  if (greet) greet.textContent = state.name ? `Welcome back, ${state.name}` : "Welcome back";
  for (const [id, index] of Object.entries(state.answers)) {
    const select = document.getElementById(`q-${id}`);
    if (select) select.value = String(index);
  }
}

function focusHeading() {
  const key = `${state.screen}:${state.part}:${state.pauseAfter}:${state.milestoneKind}`;
  if (key === focusKey) return;
  focusKey = key;
  const heading = main.querySelector("h1");
  if (!heading) return;
  heading.setAttribute("tabindex", "-1");
  heading.focus();
  const title = heading.textContent || "ActivateYourNext";
  document.title = state.screen === "home"
    ? "ActivateYourNext: Capacity for Change Assessment"
    : `${title} · ActivateYourNext`;
  announce(title);
}

function render() {
  try {
    renderStreak();
    renderProgress();
    renderScreen();
    focusHeading();
  } catch (error) {
    console.error(error);
    main.textContent = "Something on this page stumbled. Your answers are still saved on this device. Reload the page.";
  }
}

function onBegin() {
  const input = document.getElementById("name");
  if (input) state.name = cleanName(input.value);
  if (!requireEmail()) return;
  markToday();
  go("part", { part: 0 });
}

function onNext() {
  if (!partReady(state.part)) return;
  markToday();
  if (state.part === 11) {
    go("milestone", { milestoneKind: 90, milestones: { ...state.milestones, q90: true } });
    return;
  }
  if (state.part === 13) {
    if (!state.completedAt) state.completedAt = Date.now();
    go("building");
    buildTimer = setTimeout(() => {
      if (state.screen === "building") go("report");
    }, 2000);
    return;
  }
  go("pause", { pauseAfter: state.part });
}

function onBack() {
  if (state.screen === "part") {
    if (state.part === 0) go("home");
    else go("part", { part: state.part - 1 });
    return;
  }
  if (state.screen === "pause") {
    go("part", { part: state.pauseAfter });
    return;
  }
  if (state.screen === "milestone") {
    go("part", { part: state.milestoneKind === 90 ? 11 : 6 });
    return;
  }
  if (state.screen === "book") {
    go(allAnswered() ? "report" : "home");
    return;
  }
  if (state.screen === "building" || state.screen === "report") {
    go("part", { part: 13 });
    return;
  }
  go("home");
}

function onContinue() {
  if (state.screen === "pause") {
    go("part", { part: state.pauseAfter + 1 });
    return;
  }
  if (state.screen === "milestone" && state.milestoneKind === 90) {
    go("part", { part: 12 });
    return;
  }
  if (state.screen === "milestone") {
    go("part", { part: 6 });
    const next = document.getElementById("q-51");
    if (next) next.focus();
    return;
  }
  if (state.screen === "home" && !requireEmail()) return;
  if (allAnswered()) go("report");
  else go("part", { part: firstGap() });
}

function ask(message, confirmLabel) {
  const dialog = document.getElementById("confirm");
  document.getElementById("confirm-text").textContent = message;
  document.getElementById("confirm-yes").textContent = confirmLabel;
  return new Promise((resolve) => {
    const onClose = () => {
      dialog.removeEventListener("close", onClose);
      resolve(dialog.returnValue === "yes");
    };
    dialog.addEventListener("close", onClose);
    dialog.showModal();
  });
}

async function startOver() {
  const yes = await ask("This clears the answers on this device. Your streak and any past index stay.", "Clear my answers");
  if (!yes) return;
  archiveCurrent();
  state.answers = {};
  state.completedAt = null;
  state.attemptId = makeId();
  state.milestones = {};
  go("home", { part: 0 });
}

async function retake() {
  const yes = await ask("Your current index stays in the history so you can compare. The answers clear, and you begin again.", "Retake");
  if (!yes) return;
  const result = currentResult();
  if (result) remember(result);
  archiveCurrent();
  state.answers = {};
  state.completedAt = null;
  state.attemptId = makeId();
  state.milestones = {};
  go("home", { part: 0 });
}

function restore() {
  const archive = state.archive;
  if (!archive) return;
  state.answers = archive.answers || {};
  state.name = archive.name || state.name;
  state.completedAt = archive.completedAt;
  state.attemptId = archive.attemptId || state.attemptId;
  if (archive.checks) state.checks[state.attemptId] = archive.checks;
  state.archive = null;
  go(countAnswers(state.answers) === 100 ? "report" : "home");
}

function wrapText(context, text, maxWidth) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (context.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function cardCopy(kind, result) {
  const count = streakCount(state.streakDates, todayKey());
  if (kind === "streak") {
    return {
      kicker: "Day streak",
      title: `${count} day${count === 1 ? "" : "s"} in a row`,
      body: "Showing up is the skill. The rest can be learned.",
      words: `I have shown up ${count} days in a row for ActivateYourNext. By M. Murray, No Time to Waste podcast.`,
    };
  }
  if (kind === "kept") {
    const part = PARTS[state.pauseAfter] || PARTS[0];
    const lineIndex = part.id <= 11 ? part.id - 1 : 12;
    return {
      kicker: `Part ${part.id} saved`,
      title: "I kept going.",
      body: PAUSE_LINES[lineIndex],
      words: `${PAUSE_LINES[lineIndex]} ActivateYourNext. By M. Murray, No Time to Waste podcast.`,
    };
  }
  if (kind === "halfway") {
    return {
      kicker: "50 of 100",
      title: "Halfway there.",
      body: "What you are uncovering was in you all along.",
      words: "Halfway through ActivateYourNext. What I am uncovering was in me all along. By M. Murray, No Time to Waste podcast.",
    };
  }
  if (kind === "ninety") {
    return {
      kicker: "90 of 100",
      title: "Ten questions to your roadmap.",
      body: "The map is close enough to walk toward.",
      words: "Ten questions from my ActivateYourNext roadmap. By M. Murray, No Time to Waste podcast.",
    };
  }
  if (!result) return { kicker: "ActivateYourNext", title: "Your next", body: "By M. Murray, No Time to Waste podcast.", words: "" };
  if (kind === "gift" && result.topTag) {
    return {
      kicker: "Strongest gift",
      title: result.topTag.report,
      body: result.topTag.clause.charAt(0).toUpperCase() + result.topTag.clause.slice(1) + ".",
      words: `My strongest gift on ActivateYourNext is ${result.topTag.report}: ${result.topTag.clause}. By M. Murray, No Time to Waste podcast.`,
    };
  }
  if (kind === "path") {
    return {
      kicker: "Strongest path",
      title: "Your next",
      body: result.strongest,
      words: `${result.strongest} ActivateYourNext. By M. Murray, No Time to Waste podcast.`,
    };
  }
  return {
    kicker: "Capacity for Change",
    title: String(result.cciRounded),
    body: result.cciLabel,
    words: `My Capacity for Change is ${result.cciRounded}, ${result.cciLabel}. ActivateYourNext. By M. Murray, No Time to Waste podcast. A fit estimate, not a promise of income.`,
  };
}

const PLATES = {
  dawn: "art/dawn-path.jpg",
  lantern: "art/evening-lantern.jpg",
  compass: "art/open-compass.jpg",
  door: "art/open-door.jpg",
};
const plateImages = {};
for (const [key, src] of Object.entries(PLATES)) {
  const image = new Image();
  image.src = src;
  plateImages[key] = image;
}

function plateFor(kind) {
  if (kind === "streak" || kind === "kept") return plateImages.lantern;
  if (kind === "halfway" || kind === "ninety") return plateImages.compass;
  if (kind === "path" || kind === "cci") return plateImages.door;
  return plateImages.dawn;
}

function coverCrop(context, image, width, height) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawnWidth = image.naturalWidth * scale;
  const drawnHeight = image.naturalHeight * scale;
  context.drawImage(image, (width - drawnWidth) / 2, (height - drawnHeight) / 2, drawnWidth, drawnHeight);
}

function drawCard(kind, result) {
  const canvas = document.getElementById("card");
  const copy = cardCopy(kind, result);
  const context = canvas.getContext("2d");
  const image = plateFor(kind);
  const paint = () => {
    context.fillStyle = "#f7f3eb";
    context.fillRect(0, 0, 1080, 1350);
    if (image && image.complete && image.naturalWidth) {
      coverCrop(context, image, 1080, 620);
      const fade = context.createLinearGradient(0, 430, 0, 680);
      fade.addColorStop(0, "rgba(247, 243, 235, 0)");
      fade.addColorStop(1, "#f7f3eb");
      context.fillStyle = fade;
      context.fillRect(0, 430, 1080, 250);
    } else {
      context.fillStyle = "#1f3b31";
      context.fillRect(0, 0, 1080, 220);
    }
    context.fillStyle = "#1c1712";
    context.font = "600 34px Georgia, serif";
    context.fillText("ActivateYourNext", 72, 720);
    context.font = "32px Georgia, serif";
    context.fillStyle = "#3a322b";
    context.fillText("By M. Murray, No Time to Waste podcast", 72, 768);
    context.fillStyle = "#6e3a22";
    context.font = "700 32px Georgia, serif";
    context.fillText(copy.kicker.toUpperCase(), 72, 810);
    context.fillStyle = "#1c1712";
    const big = kind === "cci";
    context.font = big ? "600 150px Georgia, serif" : "600 68px Georgia, serif";
    let y = big ? 980 : 900;
    for (const line of wrapText(context, copy.title, 920)) {
      if (y > 1080) break;
      context.fillText(line, 72, y);
      y += big ? 150 : 78;
    }
    context.font = "40px Georgia, serif";
    context.fillStyle = "#3a322b";
    for (const line of wrapText(context, copy.body, 920)) {
      if (y > 1160) break;
      context.fillText(line, 72, y + 16);
      y += 52;
    }
    context.strokeStyle = "#a68456";
    context.lineWidth = 6;
    context.beginPath();
    context.moveTo(72, 1224);
    context.lineTo(360, 1224);
    context.stroke();
    context.fillStyle = "#5c534a";
    context.font = "30px Georgia, serif";
    context.fillText("For self-reflection. Not a promise of income.", 72, 1288);
  };
  paint();
  if (image && !image.complete) image.addEventListener("load", paint, { once: true });
  sharePayload = copy;
  document.getElementById("share-words").textContent = copy.words;
}

function openShare(kind) {
  drawCard(kind, currentResult());
  document.getElementById("share").showModal();
}

async function shareNative() {
  const canvas = document.getElementById("card");
  const words = sharePayload ? sharePayload.words : "";
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  const file = new File([blob], "activate-your-next.png", { type: "image/png" });
  if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
    await navigator.share({ title: "ActivateYourNext", text: words, files: [file] });
    return;
  }
  if (navigator.share) {
    await navigator.share({ title: "ActivateYourNext", text: words });
    return;
  }
  downloadCard();
}

function downloadCard() {
  const link = document.createElement("a");
  link.href = document.getElementById("card").toDataURL("image/png");
  link.download = "activate-your-next.png";
  link.click();
}

async function copyWords(text) {
  try {
    await navigator.clipboard.writeText(text);
    announce("Copied. It stays on your clipboard until you paste it.");
  } catch {
    const box = document.getElementById("summary-box") || document.getElementById("share-words");
    if (box && box.tagName === "TEXTAREA") {
      box.hidden = false;
      box.value = text;
      box.focus();
      box.select();
    }
    announce("Select the summary and copy it yourself. Nothing is sent from this page.");
  }
}

main.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action], [data-share]");
  if (!button) return;
  if (button.dataset.share) {
    openShare(button.dataset.share);
    return;
  }
  const action = button.dataset.action;
  if (action === "begin") onBegin();
  else if (action === "next") onNext();
  else if (action === "back") onBack();
  else if (action === "continue" || action === "roadmap") onContinue();
  else if (action === "stop" || action === "home") go("home");
  else if (action === "start-over") startOver();
  else if (action === "retake") retake();
  else if (action === "restore") restore();
  else if (action === "print") window.print();
  else if (action === "book") {
    const result = currentResult();
    if (result && result.cciRounded >= 75) go("book");
  }
  else if (action === "practice") go("practice");
  else if (action === "showed-up") {
    markToday();
    save();
    render();
  } else if (action === "trail") {
    if (!requireEmail()) return;
    const part = Number(button.dataset.part);
    if (partStatus(part) !== "locked") go("part", { part });
  } else if (action === "dismiss-honor") {
    state.streakHonors[button.dataset.honor] = true;
    save();
    render();
  } else if (action === "copy-summary") {
    const result = currentResult();
    if (result) copyWords(summaryText(result, formatDate(state.completedAt)));
  }
});

main.addEventListener("submit", (event) => {
  if (event.target.matches("[data-email-form]")) {
    event.preventDefault();
    if (!requireEmail()) return;
    save();
    const result = currentResult();
    if (result) recordScore(result);
    render();
    return;
  }
  if (!event.target.matches("[data-part-form]")) return;
  event.preventDefault();
  onNext();
});

main.addEventListener("change", (event) => {
  const select = event.target;
  if (select.matches("select[data-qid]")) {
    const id = Number(select.dataset.qid);
    if (select.value === "") delete state.answers[id];
    else state.answers[id] = Number(select.value);
    markToday();
    save();
    renderProgress();
    renderStreak();
    const next = main.querySelector("[data-next]");
    if (next) next.disabled = !partReady(state.part);
    if (id === 50 && select.value !== "" && !state.milestones.q50) {
      state.milestones.q50 = true;
      go("milestone", { milestoneKind: 50 });
    }
    return;
  }
  if (select.matches("input[data-check]")) {
    const bucket = { ...(state.checks[state.attemptId] || {}) };
    if (select.checked) {
      bucket[select.dataset.check] = true;
      markToday();
      announce("Checked. That is a real step.");
    } else {
      delete bucket[select.dataset.check];
    }
    state.checks[state.attemptId] = bucket;
    save();
    renderStreak();
  }
});

main.addEventListener("input", (event) => {
  if (event.target.id === "name") state.name = event.target.value.slice(0, 40);
});

main.addEventListener("focusout", (event) => {
  if (event.target.id === "name") {
    state.name = cleanName(event.target.value);
    event.target.value = state.name;
    save();
    return;
  }
  if (event.target.id !== "email") return;
  const email = cleanEmail(event.target.value);
  if (!email) return;
  state.email = email;
  event.target.value = email;
  save();
});

document.getElementById("download-card").addEventListener("click", downloadCard);
document.getElementById("native-share").addEventListener("click", () => {
  shareNative().catch(() => downloadCard());
});
document.getElementById("copy-words").addEventListener("click", () => {
  if (sharePayload) copyWords(sharePayload.words);
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

render();
