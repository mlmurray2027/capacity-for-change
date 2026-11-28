// Your Next Roadmap. Every sentence is assembled from the person's own scores.

import { fillFirstStep } from "./data/scoring.js";

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

export function safeHttp(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
  } catch {
    return "";
  }
  return "";
}

const START = {
  "Working full-time and want a way out": "working full-time and looking for a way forward",
  "Working full-time and want something on the side": "working full-time and looking for something on the side",
  "Part-time or semi-retired": "working part-time or semi-retired",
  "Recently retired or between jobs": "recently retired or between jobs",
  "Already running something of my own": "already running something of your own",
};

const PULL = {
  "I'm not sure I do": "even if you are not sure the pull is there yet",
  "Less than a year": "for less than a year",
  "1 to 3 years": "for 1 to 3 years",
  "3 to 5 years": "for 3 to 5 years",
  "More than 5 years": "for more than 5 years",
};

const GOAL = {
  "Extra income without stress": "extra income without added stress",
  "Replacing my paycheck": "your paycheck replaced",
  "Doing work that matters": "work that matters",
  "Building something for my family": "something you built for your family",
  "Freedom with my time": "freedom with your time",
  "Helping others find their way": "to help others find their way",
};

const TIME_PHRASE = {
  "Under 5": "up to 5 hours",
  "5 to 10": "5 to 10 hours",
  "10 to 20": "10 to 20 hours",
  "20 to 30": "20 to 30 hours",
  "More than 30": "more than 30 hours",
};

const PEAK = {
  "Early morning": "the early morning",
  "Late morning": "the late morning",
  Afternoon: "the afternoon",
  Evening: "the evening",
  "Late night": "the late night",
};

const ROOM = {
  "Theatre style, listening to a speaker": "a theatre-style room",
  "Classroom with discussion": "a classroom with discussion",
  "Tutorial videos at my own pace": "tutorial videos at your own pace",
  "One-on-one mentoring": "one-on-one mentoring",
  "Small-group workshop": "a small-group workshop",
};

const INCOME = {
  "Under $500": "under $500",
  "$500 to $1,500": "$500 to $1,500",
  "$1,500 to $3,000": "$1,500 to $3,000",
  "$3,000 to $6,000": "$3,000 to $6,000",
  "More than $6,000": "more than $6,000",
};

const LEGACY = {
  "Just for me, now": "It is for your own needs right now.",
  "Mostly for me": "It is mostly for you.",
  Both: "It is for you and for something that lasts.",
  "Mostly a legacy": "You want most of it to become a legacy.",
  "Something that outlives me": "You want it to outlive you.",
};

const URGENCY = {
  "Just exploring for now": "You are exploring for now, and that is a worthy place to start.",
  "Within 2 years": "You would like the next season to start within 2 years.",
  "Within a year": "You would like the next season to start within a year.",
  "Within 6 months": "You would like the next season to start within 6 months.",
  "Right now": "You want the next season to start right now.",
};

const TAG_PAYOFF = {
  HANDS: "People can see the result, and that skill can be priced.",
  TEACH: "Teaching, training, and coaching already fit the way you explain things.",
  CARE: "Care is real work, and it lasts longer when the limits are clear.",
  LEAD: "Use it to open a door for other people, not only to stand in front.",
  SELL: "It belongs in an honest offer, never in a pressured one.",
  SHARE: "A teaching or content path can use that without turning you into someone else.",
  CREATE: "Give the idea a finish line so it can leave your head and help someone.",
  ANALYZE: "People will pay for a clear read on what is stuck.",
  ORGANIZE: "Schedules, books, events, and plans behave around you.",
  CONNECT: "Introductions, rooms, and hospitality are already your tools.",
  TECH: "Families and small businesses already need what you know how to fix.",
  FIN: "That calm around money and paperwork is rare, and it is useful.",
  TRAVEL: "Trips, hosts, and itineraries are a real craft.",
  HOME: "The work is local, concrete, and easy to explain.",
  FOOD: "The table is already your tool.",
  WELL: "Guide others only as far as you have walked yourself.",
  ANIMAL: "Care for pets is real work, with real demand, in almost every town.",
  PURPOSE: "A next season that ignores meaning will not hold you.",
  TEAM: "Pick a path with a partner, a small group, or a team.",
  SOLO: "Choose a path with check-ins, not a crowd.",
};

const DIMENSION_LINE = {
  CHG: "You can face a new way of earning without freezing. That readiness is worth more than a perfect plan.",
  LRN: "You still learn on purpose. A new craft is available to you, and you have evidence.",
  INI: "You start without being pushed. A path that waits on a boss to check in would waste this.",
  TEC: "You can learn a tool and use it. Online work is open to you if you want it.",
  ENR: "Your energy can carry a real workload if you also protect your rest.",
  TRU: "People trust you. That is an asset, and it is also a responsibility.",
  COM: "You can explain a hard thing so another person can use it.",
  MND: "Your outlook is steady enough to make a decision you will still respect later.",
  RES: "A no does not end your week. You can hear it, learn, and go back out.",
  PRB: "You see what is stuck and move toward a fix. People will hand you the messy thing.",
  ORD: "You keep track and keep promises. Other people can rely on your word.",
  SRV: "Serving is not a mood for you. Aim it where it can also sustain your household.",
};

export const PHRASE_MAPS = { START, PULL, GOAL, TIME_PHRASE, PEAK, ROOM, INCOME, LEGACY, URGENCY };

function socPhrase(score) {
  if (score < 40) return "in quiet";
  if (score <= 60) return "with a mix of quiet and company";
  return "around people";
}

function indPhrase(score) {
  if (score < 40) return "do your best work by following a proven system";
  if (score <= 60) return "blend a proven system with your own adjustments";
  return "build your own way";
}

function lstClause(score) {
  if (score < 40) return "you are a natural speaker";
  if (score <= 60) return "you speak and listen in about equal measure";
  return "you are a natural listener";
}

function socialSentence(score) {
  if (score < 40) return "You recharge alone. A packed room will cost you more than it pays, so choose your company.";
  if (score <= 60) return "You recharge either way, depending on the day. The right company matters more than constant company.";
  return "You recharge with people. Work that keeps you in real conversation will fit.";
}

function listeningSentence(score) {
  if (score < 40) return "You are a natural speaker. Use that, and leave room for their answer.";
  if (score <= 60) return "You speak and listen in fairly even measure.";
  return "You are a natural listener. People will tell you things they tell almost no one.";
}

function independenceSentence(score) {
  if (score < 40) return "You do your best work inside a proven system, adjusting only what must change.";
  if (score <= 60) return "A clear model with room to adjust suits you. You do not need to invent every step.";
  return "You build your own way. A rigid script will chafe, so pick a path that lets you steer.";
}

function cciParagraph(label) {
  if (label === "Ready to launch") {
    return "You are Ready to launch. You have real fuel for change, and the habits that carry a new season are already in use. Pick a path and give it a protected week.";
  }
  if (label === "Ready with support") {
    return "You are Ready with support. You have real fuel for change, and a few habits to strengthen will make the road smoother.";
  }
  return "Build your foundation first. That is not a stop sign. It means the next wise move is a smaller one: one habit, one conversation, one skill, then the bigger step.";
}

function profileSentences(result) {
  const labels = result.context.labels;
  const gift = result.topTag
    ? `Your strongest gift is ${result.topTag.report}: ${result.topTag.clause}.`
    : "Your strongest gift is still taking shape. The paths below use the rest of what you said.";
  return [
    `You are ${START[labels.start]}, and this has been stirring ${PULL[labels.pull]}.`,
    `You recharge ${socPhrase(result.styles.SOC)}, you ${indPhrase(result.styles.IND)}, and ${lstClause(result.styles.LST)}.`,
    gift,
    `A year from now, you want ${GOAL[labels.goal]}.`,
  ];
}

function improveSentence(item, serviceName) {
  return item.action.replaceAll("{service}", serviceName.toLowerCase());
}

function checked(checks, id) {
  return checks && checks[id] ? " checked" : "";
}

function actionItem(id, text, checks) {
  return `<label class="check"><input type="checkbox" data-check="${esc(id)}"${checked(checks, id)}><span>${esc(text)}</span></label>`;
}

function meter(score, band) {
  return `<div class="meter" role="meter" aria-valuemin="15" aria-valuemax="92" aria-valuenow="${score}" aria-valuetext="${score}, ${esc(band)}"><span style="width:${score}%"></span></div><p class="meter-label"><strong>${score}</strong> · ${esc(band)}</p>`;
}

function cardList(title, kicker, listName, items) {
  const cards = items
    .map(
      (item) => `<article data-item="${esc(listName)}">
        <h4>${esc(item.name)}</h4>
        <p class="detail">${esc(item.detail)}</p>
        ${meter(item.score, item.band)}
        <p>${esc(item.why)}</p>
        ${item.notes && item.notes.length ? `<p class="note">${item.notes.map((note) => esc(note)).join(" ")}</p>` : ""}
      </article>`
    )
    .join("");
  return `<section data-list="${esc(listName)}"><h3>${esc(title)}</h3><p class="kicker">${esc(kicker)}</p>${cards}</section>`;
}

function roadmap(result, extras) {
  const labels = result.context.labels;
  const industry = result.names.industry;
  const service = result.names.service;
  const system = result.systems[0];
  const first = system && system.firstStep
    ? fillFirstStep(system.firstStep, industry, service)
    : `Talk with 3 people already working in ${system ? system.name.toLowerCase() : "your top path"} and ${industry.toLowerCase()}. Ask what a normal week looks like.`;
  const improve = result.improve[0]
    ? `Start your first Improve action: ${improveSentence(result.improve[0], service)}`
    : "You have no core area under 55. Use these 30 days to practice your strongest gift on purpose.";
  const time = TIME_PHRASE[labels.time];
  const peak = PEAK[labels.peak];
  const learn = labels.learn.charAt(0).toLowerCase() + labels.learn.slice(1);
  const room = ROOM[labels.room];
  const checks = extras.checks || {};
  const here = extras.phaseId || "";
  const mark = (id) => (here === id ? " here" : "");
  const badge = (id) => (here === id ? " · You are here" : "");

  const phases = [
    {
      id: "explore",
      title: "Days 1 to 30 · Explore",
      actions: [
        ["d30-1", first],
        ["d30-2", `Block ${time} a week at your best time, ${peak}, and protect it.`],
        ["d30-3", improve],
      ],
    },
    {
      id: "test",
      title: "Days 31 to 60 · Test",
      actions: [
        ["d60-1", `Try ${service.toLowerCase()} on a small scale: offer it to 3 people you know, volunteer it, or shadow someone who does it.`],
        ["d60-2", `Take one course or session in your learning style (${learn}), in ${room}.`],
        ["d60-3", `Compare what each path would cost against your starting budget (${labels.capital}) and income timing (${labels.runway}).`],
      ],
    },
    {
      id: "commit",
      title: "Days 61 to 90 · Commit",
      actions: [
        ["d90-1", `Choose one path from your 3 × 3 and write a 6-month goal tied to "${labels.goal}".`],
        ["d90-2", "Find accountability that fits you: a mentor, a small group, or a weekly check-in partner."],
        ["d90-3", result.cciRounded >= 75
          ? "Retake this assessment and compare your Capacity for Change Index. Book a 15-minute conversation to talk through your next step."
          : "Retake this assessment and compare your Capacity for Change Index."],
      ],
    },
  ];

  return phases
    .map(
      (phase) => `<section class="phase${mark(phase.id)}" data-phase="${phase.id}">
        <h3>${esc(phase.title)}${esc(badge(phase.id))}</h3>
        ${phase.actions.map(([id, text]) => actionItem(id, text, checks)).join("")}
      </section>`
    )
    .join("");
}

function giftBlock(gift) {
  if (gift.kind === "tag") {
    const payoff = TAG_PAYOFF[gift.code] || "";
    const clause = gift.clause ? gift.clause.charAt(0).toUpperCase() + gift.clause.slice(1) : "";
    return `<li><h3>${esc(gift.name)}</h3><p>${esc(clause)}. ${esc(payoff)}</p></li>`;
  }
  const line = DIMENSION_LINE[gift.code] || "";
  return `<li><h3>${esc(gift.name)}</h3><p>${esc(line)}</p></li>`;
}

export function renderReport(result, extras = {}) {
  const name = result.context.name;
  const labels = result.context.labels;
  const dateLabel = extras.dateLabel || "";
  const previous = extras.previous;
  const booking = safeHttp(extras.bookingUrl);
  const meeting = result.cciRounded >= 75;
  const bookControl = !meeting
    ? ""
    : booking
      ? `<a class="btn" href="${esc(booking)}" target="_blank" rel="noopener noreferrer">Book a free 15-minute conversation</a>`
      : `<button class="btn" type="button" data-action="book">Book a free 15-minute conversation</button>`;
  const beyond = extras.planDay > 90
    ? `<p class="callout">Your first 90 days are complete. Retake the assessment when you want a fresh number, and keep the habits that held.</p>`
    : extras.planDay
      ? `<p class="callout">Day ${Number(extras.planDay)} of your first 90. One checked action is a real day.</p>`
      : "";
  const comparison = previous
    ? `<p class="compare">Your previous index was ${Number(previous.cci)} (${esc(previous.label)}). This roadmap reads ${result.cciRounded}.</p>`
    : "";
  const honesty = result.honesty
    ? `<aside class="honesty"><p>A gentle note: many of your answers sat at the very top. If that was today, wonderful. If it was the day you wish for, take it once more with ordinary answers. The roadmap below still uses what you entered.</p></aside>`
    : "";
  const gifts = result.gifts.length
    ? `<ol class="gifts">${result.gifts.map(giftBlock).join("")}</ol>`
    : `<p>Nothing in your answers is at 70 yet. That is allowed. The lists below still name a direction, and the improve list tells you where a first habit would help.</p>`;
  const refine = result.refine.length
    ? `<ul>${result.refine.map((item) => `<li><strong>${esc(item.name)}.</strong> This is close. A little practice will make it sturdy.</li>`).join("")}</ul>`
    : `<p>Nothing sits in the middle. What is strong, keep using. What is low, the next list names it.</p>`;
  const improve = result.improve.length
    ? `<ul>${result.improve.map((item) => `<li><strong>${esc(item.name)}.</strong> ${esc(improveSentence(item, result.names.service))}</li>`).join("")}</ul>`
    : `<p>No core area is under 55. Keep the habits that got you here.</p>`;
  const guards = result.guards.length
    ? `<ul>${result.guards.map((guard) => `<li>${esc(guard.text)}</li>`).join("")}</ul>`
    : `<p>Nothing in your answers is waving a warning flag. Keep your pace humane anyway.</p>`;
  const closeName = name ? `${esc(name)}, you` : "You";

  return `<article class="report">
    ${honesty}
    <header class="cover">
      <p class="eyebrow">ActivateYourNext</p>
      <h1>Your Next Roadmap</h1>
      ${name ? `<p class="who">${esc(name)}</p>` : ""}
      ${dateLabel ? `<p class="date">${esc(dateLabel)}</p>` : ""}
      <p class="byline">By M. Murray, No Time to Waste podcast</p>
    </header>

    <section>
      <h2>Your Capacity for Change Index</h2>
      <p class="index-number">${result.cciRounded}</p>
      <p class="index-label">${esc(result.cciLabel)}</p>
      <p>${esc(cciParagraph(result.cciLabel))}</p>
      ${comparison}
      <p class="share-row no-print"><button type="button" class="btn secondary" data-share="cci">Save this number</button></p>
    </section>

    <section>
      <h2>Who you are right now</h2>
      ${profileSentences(result).map((sentence) => `<p>${esc(sentence)}</p>`).join("")}
    </section>

    <section>
      <h2>Your gifts and strengths</h2>
      ${gifts}
      ${result.topTag ? `<p class="share-row no-print"><button type="button" class="btn secondary" data-share="gift">Save your strongest gift</button></p>` : ""}
    </section>

    <section>
      <h2>Your internal tools</h2>
      <ul class="tools">
        <li>You learn best by ${esc(labels.learn.charAt(0).toLowerCase() + labels.learn.slice(1))}, in ${esc(ROOM[labels.room])}.</li>
        <li>Your best energy is in ${esc(PEAK[labels.peak])}.</li>
        <li>${esc(socialSentence(result.styles.SOC))}</li>
        <li>${esc(listeningSentence(result.styles.LST))}</li>
        <li>${esc(independenceSentence(result.styles.IND))}</li>
      </ul>
    </section>

    <section>
      <h2>Areas to refine, improve and guard</h2>
      <h3>Refine</h3>
      ${refine}
      <h3>Improve</h3>
      ${improve}
      <h3>Guard</h3>
      ${guards}
    </section>

    <section>
      <h2>Your 3 × 3 recommendations</h2>
      <div class="cards">
        ${cardList("Industries", "Where you would work", "industry", result.industries)}
        ${cardList("Systems", "How you would earn", "system", result.systems)}
        ${cardList("Services", "What you would offer", "service", result.services)}
      </div>
      <p class="disclaimer">Scores show how well each path fits your answers today. They are not a promise of income or results. They already account for the time, money, and timeline you named.</p>
    </section>

    <section class="path-callout">
      <h2>Your strongest combined path</h2>
      <p class="path-line">${esc(result.strongest)}</p>
      <p class="share-row no-print"><button type="button" class="btn secondary" data-share="path">Save this path</button></p>
    </section>

    <section>
      <h2>Your 30/60/90-day roadmap</h2>
      ${beyond}
      <p>The extra income you want is ${esc(INCOME[labels.income])} a month. ${esc(LEGACY[labels.legacy])} ${esc(URGENCY[labels.urgency])}</p>
      ${roadmap(result, extras)}
    </section>

    <section class="close">
      <h2>Your next step</h2>
      <p>${closeName} have spent enough years waiting for a perfect moment. It will not tap you on the shoulder. You have a map now. Take the first step this week, while the honesty is still warm. There is no time to waste, and there is plenty of good work left in you.</p>
      <p>Come back tomorrow. The day count on this plan moves, and a short note will be waiting.</p>
      <div class="end-actions no-print">
        ${bookControl}
        <button class="btn secondary" type="button" data-action="print">Print or save as PDF</button>
        <button class="btn secondary" type="button" data-action="retake">Retake the assessment</button>
      </div>
    </section>
    <p class="print-disclaimer">This assessment is for self-reflection. It is not career, financial, legal or medical advice.</p>
  </article>`;
}

export function summaryText(result, dateLabel) {
  const name = result.context.name ? `${result.context.name}\n` : "";
  const gift = result.topTag ? result.topTag.report : "Still taking shape";
  const invite = result.cciRounded >= 75 ? "\nI would like a 15-minute conversation with Mr. Murray." : "";
  return `${name}ActivateYourNext — Capacity for Change\n${dateLabel}\nCapacity for Change: ${result.cciRounded} (${result.cciLabel})\nStrongest gift: ${gift}\n${result.strongest}${invite}\nThis number is a fit estimate, not a promise of income.`;
}
