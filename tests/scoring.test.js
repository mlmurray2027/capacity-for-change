import { QUESTIONS, PARTS, QUESTION_BY_ID } from "../data/questions.js";
import {
  DIMENSIONS,
  STYLES,
  TAGS,
  DRIVER_LANGUAGE,
  gateStatus,
  penaltyFrom,
  successPotential,
  whySentence,
  rankCandidates,
  applyStartNow,
  tagDeltaFor,
  scoreAssessment,
} from "../data/scoring.js";
import { renderReport, esc, PHRASE_MAPS } from "../report.js";
import { streakCount, bestStreak, planDayNumber, PAUSE_LINES } from "../data/stickiness.js";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    passed += 1;
    return;
  }
  failed += 1;
  console.error("FAIL:", message);
}

function sameMembers(a, b) {
  const left = [...a].map(String).sort();
  const right = [...b].map(String).sort();
  return left.length === right.length && left.every((value, index) => value === right[index]);
}

function fill(overrides = {}, fallback = 2) {
  const answers = {};
  for (const question of QUESTIONS) {
    const top = question.options.length - 1;
    const value = Object.prototype.hasOwnProperty.call(overrides, question.id) ? overrides[question.id] : fallback;
    answers[question.id] = Math.min(value, top);
  }
  return answers;
}

function tops() {
  const answers = {};
  for (const question of QUESTIONS) answers[question.id] = question.options.length - 1;
  return answers;
}

function zeros() {
  const answers = {};
  for (const question of QUESTIONS) answers[question.id] = 0;
  return answers;
}

const scaledIds = new Set();
for (const ids of Object.values(DIMENSIONS)) ids.forEach((id) => scaledIds.add(id));
for (const ids of Object.values(STYLES)) ids.forEach((id) => scaledIds.add(id));
const actualScaled = QUESTIONS.filter((question) => question.type === "scaled").map((question) => question.id);
assert(QUESTIONS.length === 100, "100 questions");
assert(new Set(QUESTIONS.map((question) => question.id)).size === 100, "unique ids");
for (let id = 1; id <= 100; id += 1) assert(QUESTION_BY_ID.has(id), `question ${id} exists`);
assert(sameMembers(scaledIds, actualScaled), "scaled questions match the dimension and style tables");
assert(PARTS.length === 14, "14 parts");

const partCounts = [6, 7, 8, 9, 8, 6, 10, 7, 8, 6, 9, 6, 6, 4];
partCounts.forEach((count, index) => {
  const found = QUESTIONS.filter((question) => question.part === index + 1).length;
  assert(found === count, `part ${index + 1} has ${count} questions, found ${found}`);
});

for (const question of QUESTIONS) {
  assert(question.options.length >= 4 && question.options.length <= 6, `q${question.id} option count`);
  assert(["scaled", "choice", "context"].includes(question.type), `q${question.id} type`);
  if (question.type === "scaled") {
    const expected = [];
    for (const [code, ids] of Object.entries(DIMENSIONS)) if (ids.includes(question.id)) expected.push(code);
    for (const [code, ids] of Object.entries(STYLES)) if (ids.includes(question.id)) expected.push(code);
    assert(sameMembers(expected, question.codes), `q${question.id} codes ${question.codes} vs ${expected}`);
  }
  for (const option of question.options) {
    for (const tag of option.tags || []) assert(TAGS[tag], `unknown tag ${tag} on q${question.id}`);
  }
}

for (const code of Object.keys(TAGS)) assert(DRIVER_LANGUAGE[code], `driver language for ${code}`);
assert(PAUSE_LINES.length === 14, "14 encouragement lines");
assert(new Set(PAUSE_LINES).size === 14, "encouragement lines are distinct");

assert(tagDeltaFor(QUESTION_BY_ID.get(24), 0).VIDEO === undefined, "learning markers are not gift tags");
assert(Object.keys(tagDeltaFor(QUESTION_BY_ID.get(24), 0)).length === 0, "q24 adds no gift tag");
assert(tagDeltaFor(QUESTION_BY_ID.get(30), 0).ORGANIZE === 25, "q30 organize");
assert(tagDeltaFor(QUESTION_BY_ID.get(60), 1).SELL === -25, "q60 sell penalty");
assert(tagDeltaFor(QUESTION_BY_ID.get(79), 3).TEACH === 25 && tagDeltaFor(QUESTION_BY_ID.get(79), 3).SELL === 25, "q79 two tags");

assert(successPotential(400 / 6, 60, 12, 0) === 52, "success potential formula");
assert(successPotential(100, 100, 0, 10) === 92, "cap at 92");
assert(successPotential(0, 0, 24, 0) === 15, "floor at 15");
assert(penaltyFrom(["unmet", "unmet", "unmet"]) === 24, "penalty caps at 24");
assert(penaltyFrom(["half", "unmet"]) === 18, "half plus unmet");

const ctx = { timeIndex: 0, capitalIndex: 3, runwayIndex: 4, legacyIndex: 0, physLimit: false };
assert(gateStatus({ type: "capital", level: "50k" }, ctx, {}) === "half", "franchise capital half-met");
assert(gateStatus({ type: "capital", level: "50k" }, { ...ctx, capitalIndex: 4 }, {}) === "met", "franchise capital met");
assert(gateStatus({ type: "capital", level: "50k" }, { ...ctx, capitalIndex: 2 }, {}) === "unmet", "franchise capital unmet");
assert(gateStatus({ type: "phys", half: true }, { ...ctx, physLimit: true }, {}) === "half", "pet sitting half gate");
assert(gateStatus({ type: "phys" }, { ...ctx, physLimit: true }, {}) === "unmet", "full physical gate");

const why = whySentence("Travel planning", [
  { code: "TRAVEL", score: 90, weight: 3 },
  { code: "ORGANIZE", score: 80, weight: 2 },
  { code: "CONNECT", score: 70, weight: 1 },
  { code: "TEC", score: 30, weight: 1 },
]);
assert(
  why === "Travel planning fits your Explorer and Organizer gifts. Building comfort with online tools would strengthen it.",
  `why sentence: ${why}`
);

const tied = rankCandidates([
  { id: "a", name: "A", score: 70, primaryAvg: 40 },
  { id: "b", name: "B", score: 69, primaryAvg: 90 },
]);
assert(tied[0].id === "b", "within 2 points, higher primary average wins");
const clear = rankCandidates([
  { id: "a", name: "A", score: 73, primaryAvg: 10 },
  { id: "b", name: "B", score: 70, primaryAvg: 99 },
]);
assert(clear[0].id === "a", "more than 2 points apart, higher score wins");

const swapped = applyStartNow([
  { id: "a", penalty: 12 },
  { id: "b", penalty: 12 },
  { id: "c", penalty: 6 },
  { id: "d", penalty: 0 },
]);
assert(swapped.map((item) => item.id).join() === "a,b,d", "start-now swaps the third for an open path");
const kept = applyStartNow([
  { id: "a", penalty: 12 },
  { id: "b", penalty: 0 },
  { id: "c", penalty: 6 },
  { id: "d", penalty: 0 },
]);
assert(kept.map((item) => item.id).join() === "a,b,c", "start-now stays put when a top path is open");

function inRange(result) {
  for (const list of [result.all.systems, result.all.industries, result.all.services]) {
    for (const item of list) {
      assert(item.score >= 15 && item.score <= 92, `${item.name} score ${item.score}`);
    }
  }
  assert(result.systems.length === 3 && result.industries.length === 3 && result.services.length === 3, "3 x 3");
}

const hands = fill({
  1: 0, 4: 2, 5: 1, 9: 3, 10: 4, 11: 4, 29: 0, 30: 2,
  31: 4, 32: 4, 34: 4, 35: 3, 37: 3, 39: 1, 40: 1, 41: 0, 42: 1, 43: 1, 44: 0,
  52: 2, 53: 5, 59: 4, 60: 0, 76: 4, 77: 0, 78: 0, 79: 2, 80: 3, 81: 0, 82: 0,
  83: 3, 85: 4, 86: 4, 87: 4, 88: 4, 89: 4, 90: 4, 91: 2, 95: 2, 96: 0, 99: 0,
  7: 4, 12: 3, 13: 4,
}, 2);
const handsResult = scoreAssessment(hands, { name: "Ada" });
inRange(handsResult);
assert(
  handsResult.industries.some((item) => item.id === "trades") || handsResult.services.some((item) => item.id === "handyman"),
  "skilled trades or handyman ranks high"
);
assert(
  handsResult.systems.some((item) => item.id === "parttime" || item.id === "local"),
  "part-time employment or a local service business appears"
);
assert(!handsResult.honesty, "hands persona is not an all-top pattern");

const people = fill({
  4: 3, 5: 2, 9: 3, 11: 2, 29: 1, 45: 4, 46: 4, 47: 4, 48: 4, 49: 4, 50: 4,
  51: 4, 52: 4, 53: 5, 54: 4, 57: 4, 58: 4, 59: 1, 60: 3, 62: 4, 63: 4, 66: 4, 67: 4,
  68: 4, 70: 4, 71: 4, 72: 4, 73: 4, 74: 4, 75: 4, 90: 4, 92: 4, 93: 4, 94: 4, 99: 4,
  32: 3, 85: 3, 86: 3, 87: 3, 88: 3, 89: 3,
  77: 1, 78: 5, 79: 3, 80: 0, 91: 1, 95: 0, 96: 3,
}, 3);
const peopleResult = scoreAssessment(people, { name: "Belle" });
inRange(peopleResult);
assert(
  peopleResult.systems.some((item) => item.id === "teambuild" || item.id === "licensed"),
  "team-build or licensed agent ranks high"
);

const quiet = fill({
  9: 0, 11: 0, 29: 2, 30: 0, 39: 4, 40: 4, 41: 2, 42: 4, 43: 3, 44: 4,
  50: 0, 51: 0, 52: 1, 53: 1, 55: 4, 56: 4, 57: 0, 58: 0, 59: 4, 60: 4, 62: 0, 63: 1, 66: 1, 67: 0,
  68: 2, 77: 4, 78: 2, 80: 4, 81: 5, 82: 3, 85: 4, 86: 4, 87: 4, 88: 4, 89: 4, 90: 4,
  91: 3, 92: 2, 94: 4, 96: 2, 7: 1, 10: 1, 12: 1, 13: 2,
  79: 0, 95: 3,
}, 2);
const quietResult = scoreAssessment(quiet, { name: "Cal" });
inRange(quietResult);
const gated = new Set(["caregiving", "handyman", "petsit"]);
for (const service of quietResult.services) {
  assert(!gated.has(service.id), `physical gate stayed out of the top 3 (${service.id})`);
}
assert(
  quietResult.services.some((item) => item.id === "bookkeeping" || item.id === "techhelp"),
  "bookkeeping or tech help ranks high"
);

for (const sample of [scoreAssessment(tops()), scoreAssessment(zeros())]) {
  inRange(sample);
  const html = renderReport(sample, { dateLabel: "November 28, 2026", planDay: 1, phaseId: "explore", checks: {} });
  assert((html.match(/data-item="industry"/g) || []).length === 3, "report industries");
  assert((html.match(/data-item="system"/g) || []).length === 3, "report systems");
  assert((html.match(/data-item="service"/g) || []).length === 3, "report services");
  assert(html.includes("Scores show how well each path fits your answers today."), "score disclaimer");
  assert(html.includes("This assessment is for self-reflection."), "footer disclaimer");
}
assert(scoreAssessment(tops()).honesty, "honesty check when almost every scaled answer is the top");
assert(!scoreAssessment(zeros()).honesty, "low answers are not the honesty pattern");

const named = scoreAssessment(hands, { name: '<Ada>' });
const namedHtml = renderReport(named, { dateLabel: "November 28, 2026" });
const highHtml = renderReport(scoreAssessment(tops()), {});
const lowHtml = renderReport(scoreAssessment(zeros()), {});
assert(scoreAssessment(tops()).cciRounded >= 75, "top answers reach 75");
assert(scoreAssessment(zeros()).cciRounded < 75, "low answers stay under 75");
assert(highHtml.includes("Book a free 15-minute conversation"), "meeting shows at 75 or above");
assert(highHtml.includes("Book a 15-minute conversation"), "roadmap invitation shows at 75 or above");
assert(!lowHtml.includes("15-minute"), "meeting stays hidden below 75");
assert(lowHtml.includes("Your Next Roadmap"), "roadmap stays below 75");
assert(lowHtml.includes("Your 30/60/90-day roadmap"), "plan stays below 75");

assert(namedHtml.includes("&lt;Ada&gt;"), "name is escaped");
assert(!namedHtml.includes("<Ada>"), "raw name is not injected");
assert(esc(`<img "x">`) === "&lt;img &quot;x&quot;&gt;", "escape helper");

for (const [questionId, map] of [[1, PHRASE_MAPS.START], [2, PHRASE_MAPS.PULL], [3, PHRASE_MAPS.URGENCY], [4, PHRASE_MAPS.TIME_PHRASE], [8, PHRASE_MAPS.PEAK], [25, PHRASE_MAPS.ROOM], [97, PHRASE_MAPS.INCOME], [98, PHRASE_MAPS.LEGACY], [100, PHRASE_MAPS.GOAL]]) {
  for (const option of QUESTION_BY_ID.get(questionId).options) {
    assert(map[option.label], `phrase for q${questionId}: ${option.label}`);
  }
}

assert(streakCount(["2026-11-26", "2026-11-27", "2026-11-28"], "2026-11-28") === 3, "streak includes today");
assert(streakCount(["2026-11-26", "2026-11-27", "2026-11-28"], "2026-11-29") === 3, "streak stays alive through yesterday");
assert(streakCount(["2026-11-26", "2026-11-27"], "2026-11-29") === 0, "a missed day ends the live streak");
assert(bestStreak(["2026-11-01", "2026-11-02", "2026-11-04", "2026-11-05", "2026-11-06"]) === 3, "best streak");
const day = planDayNumber(new Date(2026, 10, 28).getTime(), new Date(2026, 11, 2));
assert(day === 5, `plan day ${day}`);

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "tests") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (/\.(html|css|js|svg|webmanifest|json)$/.test(name)) files.push(path);
  }
  return files;
}

const banned = ["Cla" + "ude", "Gr" + "ok", "Curs" + "or"];
for (const file of walk(new URL("..", import.meta.url).pathname)) {
  const text = readFileSync(file, "utf8");
  for (const word of banned) assert(!text.includes(word), `${file} contains a vendor name`);
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
