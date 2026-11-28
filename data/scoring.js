// Scoring model for the Capacity for Change assessment.
// Success Potential is a fit estimate, never a promise of income or results.

import { QUESTION_BY_ID, QUESTIONS } from "./questions.js";

export const DIMENSIONS = {
  CHG: [6, 14, 15, 16, 17, 18, 19, 20, 21],
  LRN: [22, 23, 26, 27, 28],
  INI: [31, 32, 33, 34, 35, 36, 37, 38],
  TEC: [39, 40, 41, 42, 43, 44],
  ENR: [7, 9, 10, 11, 12, 13],
  TRU: [45, 46, 47, 48, 49, 50, 54, 63, 90],
  COM: [61, 84],
  MND: [64, 65, 69],
  RES: [70, 71, 72, 73, 74, 75],
  PRB: [37, 76, 83],
  ORD: [32, 85, 86, 87, 88, 89, 90],
  SRV: [68, 92],
};

export const STYLES = {
  SOC: [50, 51, 57, 58, 62, 63, 66, 67],
  LST: [55, 56],
  SHR: [93],
  PPL: [94],
  IND: [29],
};

export const CORE_DIMENSIONS = ["CHG", "LRN", "INI", "TEC", "ENR", "RES", "ORD", "COM"];

export const DIMENSION_NAMES = {
  CHG: "Change readiness",
  LRN: "Learning agility",
  INI: "Initiative",
  TEC: "Technology comfort",
  ENR: "Energy and capacity",
  TRU: "Trust and influence",
  COM: "Communication",
  MND: "Mindset",
  RES: "Resilience",
  PRB: "Problem solving",
  ORD: "Order and follow-through",
  SRV: "Service heart",
};

export const TAGS = {
  HANDS: { report: "The Builder", clause: "you fix and make things", short: "Builder" },
  TEACH: { report: "The Teacher", clause: "you help people understand", short: "Teacher" },
  CARE: { report: "The Caregiver", clause: "people feel safe with you", short: "Caregiver" },
  LEAD: { report: "The Leader", clause: "people follow your lead", short: "Leader" },
  SELL: { report: "The Persuader", clause: "you move people to act", short: "Persuader" },
  SHARE: { report: "The Messenger", clause: "you love passing on what works", short: "Messenger" },
  CREATE: { report: "The Creator", clause: "you see what isn't there yet", short: "Creator" },
  ANALYZE: { report: "The Thinker", clause: "you figure out how things work", short: "Thinker" },
  ORGANIZE: { report: "The Organizer", clause: "you bring order to chaos", short: "Organizer" },
  CONNECT: { report: "The Connector", clause: "you bring people together", short: "Connector" },
  TECH: { report: "The Tech Helper", clause: "you make devices behave", short: "Tech Helper" },
  FIN: { report: "The Numbers Person", clause: "money and paperwork make sense to you", short: "Numbers Person" },
  TRAVEL: { report: "The Explorer", clause: "you light up planning experiences", short: "Explorer" },
  HOME: { report: "The Home Expert", clause: "property and homes interest you", short: "Home Expert" },
  FOOD: { report: "The Host", clause: "you feed and gather people", short: "Host" },
  WELL: { report: "The Wellness Guide", clause: "health and energy interest you", short: "Wellness Guide" },
  ANIMAL: { report: "The Animal Lover", clause: "you are good to animals", short: "Animal Lover" },
  PURPOSE: { report: "Purpose-Driven", clause: "meaning guides your choices", short: "Purpose" },
  TEAM: { report: "Team Player", clause: "you do your best work alongside others", short: "Team Player" },
  SOLO: { report: "Independent Worker", clause: "you do your best work on your own", short: "Independent Worker" },
};

// fit: words that can follow "your". build: words that can follow "Building".
export const DRIVER_LANGUAGE = {
  CHG: { fit: "readiness to change", build: "your comfort with change" },
  LRN: { fit: "learning agility", build: "your learning habit" },
  INI: { fit: "initiative", build: "your habit of starting" },
  TEC: { fit: "comfort with technology", build: "comfort with online tools" },
  ENR: { fit: "energy", build: "your energy and recovery" },
  TRU: { fit: "the trust people already give you", build: "the trust you build with people" },
  COM: { fit: "communication", build: "the clarity of your explanations" },
  MND: { fit: "outlook", build: "your outlook and composure" },
  RES: { fit: "resilience", build: "your recovery after a setback" },
  PRB: { fit: "problem solving", build: "your habit of stepping in when a problem shows up" },
  ORD: { fit: "follow-through", build: "your order and follow-through" },
  SRV: { fit: "service", build: "your comfort serving others" },
  SOC: { fit: "social energy", build: "time with people" },
  LST: { fit: "listening", build: "your listening" },
  SHR: { fit: "sharing what works", build: "sharing what you know" },
  PPL: { fit: "work with people", build: "your comfort working with people" },
  IND: { fit: "independent way of working", build: "your own way of working" },
  PROVEN: { fit: "comfort with a proven system", build: "comfort with a proven system" },
  HANDS: { fit: "Builder", gift: true, build: "your hands-on skill" },
  TEACH: { fit: "Teacher", gift: true, build: "your teaching" },
  CARE: { fit: "Caregiver", gift: true, build: "your care for people" },
  LEAD: { fit: "Leader", gift: true, build: "your leadership" },
  SELL: { fit: "Persuader", gift: true, build: "your ease asking people to act" },
  SHARE: { fit: "Messenger", gift: true, build: "your love of passing on what works" },
  CREATE: { fit: "Creator", gift: true, build: "your creative follow-through" },
  ANALYZE: { fit: "Thinker", gift: true, build: "your habit of figuring out how things work" },
  ORGANIZE: { fit: "Organizer", gift: true, build: "your organizing" },
  CONNECT: { fit: "Connector", gift: true, build: "your way of bringing people together" },
  TECH: { fit: "Tech Helper", gift: true, build: "your tech helpfulness" },
  FIN: { fit: "Numbers Person", gift: true, build: "your ease with money and paperwork" },
  TRAVEL: { fit: "Explorer", gift: true, build: "your travel planning" },
  HOME: { fit: "Home Expert", gift: true, build: "your interest in homes and property" },
  FOOD: { fit: "Host", gift: true, build: "your hosting" },
  WELL: { fit: "Wellness Guide", gift: true, build: "your wellness interest" },
  ANIMAL: { fit: "Animal Lover", gift: true, build: "your care for animals" },
  PURPOSE: { fit: "Purpose", gift: true, build: "a clearer tie between the work and your purpose" },
  TEAM: { fit: "Team Player", gift: true, build: "your ease working alongside others" },
  SOLO: { fit: "Independent Worker", gift: true, build: "your ease working on your own" },
};

export const IMPROVE_ACTIONS = {
  CHG: "Each week, do one small thing outside your routine and write down what you learned.",
  LRN: "Spend 15 minutes a day learning one new skill tied to {service}.",
  INI: "Write 3 goals for the week every Sunday and check them off by Saturday.",
  TEC: "Learn one tool a week: video calls, a calendar app, then one social media platform.",
  ENR: "Protect your rest first. Add one short walk a day and build up from there.",
  RES: "After every \"no\", write one thing it taught you. Aim to collect 10 lessons.",
  ORD: "Use one calendar for everything and review it every morning for 5 minutes.",
  COM: "Practice explaining what you do in 30 seconds to 3 friends and ask what they heard.",
};

export const GUARD_TEXT = {
  temper: "Protect your relationships by building a pause before you answer, so heat does not choose your words.",
  burnout: "Your giving heart needs a refill schedule. Put rest on the calendar before you promise more.",
  overcommit: "Saying yes to everything can crowd out your next. Leave one commitment undone on purpose.",
  boundaries: "Kindness works best with clear limits. Decide what you will not give away before you are asked.",
  connection: "Your next will need people around you. One real conversation this week is a fair start.",
  shiny: "You love new ideas. Finish one before starting the next, and let the new one wait its turn.",
  urgency: "Don't let pressure rush you into a path that needs time. A smaller step can still bring income sooner.",
  blunt: "Your honesty lands better with one warm sentence in front of it.",
  quiet: "Say the useful thing out loud. People cannot follow a thought you only think.",
  stubborn: "Hold the goal tightly and the method loosely. That is strength without getting stuck.",
};

const BEST = (...codes) => ({ best: codes });

export const SYSTEMS = [
  {
    id: "franchise",
    name: "Franchise ownership",
    detail: "A proven business you operate locally",
    path: "a franchise you own",
    primary: ["ORD", "INI"],
    supporting: ["LEAD", "PROVEN", "ENR"],
    light: ["FIN"],
    gates: [
      { type: "capital", level: "50k" },
      { type: "time", hours: 20 },
    ],
    firstStep: "Request disclosure documents from 2 franchises in {industry} and review them with an advisor before signing anything.",
  },
  {
    id: "teambuild",
    name: "Team-build or direct sales",
    detail: "Network marketing and direct sales, on the same terms as every other path",
    path: "a team-build or direct-sales model",
    primary: ["TRU", "RES"],
    supporting: ["SOC", BEST("SELL", "SHARE"), "PROVEN"],
    light: ["LRN", "TEC"],
    gates: [
      { type: "runway", months: 3 },
      { type: "time", hours: 5 },
    ],
    firstStep: "Sit in on 2 business presentations from different companies, and ask how people at your level actually spend their week.",
  },
  {
    id: "online",
    name: "Online business",
    detail: "Digital products, content, or e-commerce",
    path: "an online business",
    primary: ["TEC", "INI"],
    supporting: ["CREATE", "LRN", "IND"],
    light: ["SHARE"],
    gates: [
      { type: "runway", months: 6 },
      { type: "tec", min: 40 },
    ],
    firstStep: "Choose one topic you could teach or one product you love, and study 3 people already doing it well online.",
  },
  {
    id: "consulting",
    name: "Consulting and advisory",
    detail: "Advice people already ask you for",
    path: "consulting and advisory work",
    primary: ["TRU", "PRB"],
    supporting: ["ANALYZE", "LEAD", "COM"],
    light: ["IND"],
    gates: [],
    firstStep: "List the 5 problems people already bring to you, and pick the one you solve best.",
  },
  {
    id: "freelance",
    name: "Freelance or project work",
    detail: "Projects you take on your own",
    path: "freelance or project work",
    primary: ["IND", "ORD"],
    supporting: ["TEC", BEST("HANDS", "CREATE", "TECH", "FIN", "ORGANIZE")],
    light: ["INI"],
    gates: [],
    firstStep: "Create a simple one-page description of {service} and show it to 3 people for feedback.",
  },
  {
    id: "parttime",
    name: "Part-time or encore employment",
    detail: "A role beside, or after, a long career",
    path: "part-time or encore employment",
    primary: ["ORD", "PROVEN"],
    supporting: ["SRV", "TEAM"],
    light: ["ENR"],
    gates: [],
    bonus: { type: "runwayUnder", months: 3, points: 8 },
    firstStep: "List 5 local employers in {industry} and look at what roles they hire for part-time.",
  },
  {
    id: "local",
    name: "Owner-operated local service business",
    detail: "A service you run in your own town",
    path: "an owner-operated local service",
    primary: ["INI", BEST("HANDS", "CARE", "FOOD", "ORGANIZE")],
    supporting: ["TRU", "ORD", "ENR"],
    light: ["FIN"],
    gates: [
      { type: "capital", level: "500" },
      { type: "time", hours: 10 },
    ],
    firstStep: "Price {service} by calling 3 local providers, then list what you would need to start.",
  },
  {
    id: "licensed",
    name: "Licensed or commission agent",
    detail: "Real estate, insurance, or host-agency travel",
    path: "a licensed or host-agency model",
    primary: ["TRU", "RES", "ORD"],
    supporting: ["SELL", BEST("FIN", "HOME", "TRAVEL", "LRN")],
    light: ["TEC"],
    gates: [
      { type: "capital", level: "500" },
      { type: "runway", months: 3 },
    ],
    firstStep: "Look up the licensing or host-agency steps in your state for {industry}, with costs and time.",
  },
  {
    id: "nonprofit",
    name: "Nonprofit, ministry or social enterprise",
    detail: "Mission work that can also sustain you",
    path: "a nonprofit, ministry, or social enterprise",
    primary: ["SRV", "PURPOSE"],
    supporting: ["LEAD", "CONNECT", "ORD"],
    light: ["TRU"],
    gates: [],
    bonus: { type: "legacyAtLeast", index: 3, points: 5 },
    firstStep: "Volunteer with 2 groups already serving the people you care about before starting your own.",
  },
];

export const INDUSTRIES = [
  { id: "homecare", name: "Home care and senior services", detail: "Helping people stay safe at home", primary: ["CARE", "SRV"], supporting: ["ENR", "TRU"], light: ["LST"], gates: [] },
  { id: "wellness", name: "Health, wellness and fitness", detail: "Energy, health, and daily habits", primary: ["WELL"], supporting: ["ENR", "SRV"], light: ["MND"], gates: [] },
  { id: "travel", name: "Travel and hospitality", detail: "Trips, guests, and experiences", primary: ["TRAVEL"], supporting: ["CONNECT", "ORGANIZE"], light: ["SOC"], gates: [] },
  { id: "education", name: "Education, training and coaching", detail: "Helping people learn a skill", primary: ["TEACH"], supporting: ["COM", "LRN"], light: ["LEAD"], gates: [] },
  { id: "faith", name: "Faith, community and nonprofit", detail: "Meaning, service, and gathering", primary: ["PURPOSE"], supporting: ["SRV", "CONNECT"], light: ["LEAD"], gates: [] },
  { id: "property", name: "Real estate and property", detail: "Homes, land, and places", primary: ["HOME"], supporting: ["TRU", "RES"], light: ["FIN"], gates: [] },
  { id: "trades", name: "Skilled trades and home services", detail: "Building, fixing, and maintaining", primary: ["HANDS"], supporting: ["ENR", "PRB"], light: ["ORD"], gates: [{ type: "phys" }] },
  { id: "food", name: "Food and events", detail: "Feeding people and hosting gatherings", primary: ["FOOD"], supporting: ["CONNECT", "ENR"], light: ["ORGANIZE"], gates: [] },
  { id: "finance", name: "Personal finance and insurance", detail: "Money, risk, and planning", primary: ["FIN"], supporting: ["TRU", "ORD"], light: ["ANALYZE"], gates: [] },
  { id: "creative", name: "Creative arts and media", detail: "Making and sharing original work", primary: ["CREATE"], supporting: ["TEC", "IND"], light: ["SHARE"], gates: [] },
  { id: "digital", name: "Technology and digital services", detail: "Tools, sites, and online help", primary: ["TECH"], supporting: ["TEC", "PRB"], light: ["LRN"], gates: [] },
  { id: "pets", name: "Pets and animal care", detail: "Care for animals and their people", primary: ["ANIMAL"], supporting: ["ENR", "SRV"], light: ["ORD"], gates: [] },
  { id: "business", name: "Business and professional services", detail: "Order, numbers, and operations", primary: ["ORGANIZE"], supporting: ["ORD", "FIN"], light: ["TEC"], gates: [] },
  { id: "retail", name: "Retail and consumer products", detail: "Products people take home", primary: ["SELL"], supporting: ["SOC", "RES"], light: ["TEC"], gates: [] },
];

export const SERVICES = [
  { id: "coaching", name: "Coaching and mentoring", detail: "Walking with someone toward a goal", primary: ["LEAD"], supporting: ["LST", "TRU"], light: ["TEACH"], gates: [] },
  { id: "caregiving", name: "Caregiving and companionship", detail: "Presence and practical help", primary: ["CARE", "SRV"], supporting: ["LST"], light: ["ENR"], gates: [{ type: "phys" }] },
  { id: "teaching", name: "Teaching, tutoring and training", detail: "Explaining until it clicks", primary: ["TEACH"], supporting: ["COM"], light: ["SRV", "LRN"], gates: [] },
  { id: "handyman", name: "Handyman and repair", detail: "Fixing what is broken", primary: ["HANDS"], supporting: ["PRB", "ENR"], light: ["ORD"], gates: [{ type: "phys" }] },
  { id: "travelplan", name: "Travel planning", detail: "Trips arranged with care", primary: ["TRAVEL"], supporting: ["ORGANIZE"], light: ["TEC", "CONNECT"], gates: [] },
  { id: "advisory", name: "Consulting and advisory", detail: "A clear read on a real problem", primary: ["ANALYZE"], supporting: ["PRB", "TRU"], light: ["COM"], gates: [] },
  { id: "sales", name: "Sales and product representation", detail: "Helping someone choose and act", primary: ["SELL"], supporting: ["RES", "SOC"], light: ["TRU"], gates: [] },
  { id: "writing", name: "Writing, design and media", detail: "Words, images, and stories", primary: ["CREATE"], supporting: ["TEC"], light: ["IND"], gates: [] },
  { id: "bookkeeping", name: "Bookkeeping, admin and organizing", detail: "Books, calendars, and order", primary: ["ORGANIZE", "ORD"], supporting: ["FIN"], light: ["TEC"], gates: [] },
  { id: "events", name: "Event planning and hosting", detail: "Gatherings that feel looked after", primary: ["CONNECT"], supporting: ["FOOD", "ORGANIZE"], light: ["ENR"], gates: [] },
  { id: "petsit", name: "Pet sitting and animal care", detail: "Reliable care for animals", primary: ["ANIMAL"], supporting: ["ORD"], light: ["SRV"], gates: [{ type: "phys", half: true }] },
  { id: "techhelp", name: "Tech help and setup", detail: "Phones, computers, and simple systems", primary: ["TECH"], supporting: ["TEC"], light: ["LST", "SRV"], gates: [] },
  { id: "fitness", name: "Wellness and fitness guidance", detail: "Habits that support health", primary: ["WELL"], supporting: ["ENR"], light: ["LEAD", "SRV"], gates: [] },
  { id: "community", name: "Community, ministry and support-group leadership", detail: "A group with a purpose", primary: ["PURPOSE"], supporting: ["CARE", "LEAD"], light: ["CONNECT"], gates: [] },
];

export function clamp(value, low, high) {
  return Math.min(high, Math.max(low, value));
}

export function scaledValue(question, index) {
  const span = question.options.length - 1;
  return (index / span) * 100;
}

export function tagDeltaFor(question, index) {
  const option = question.options[index];
  const deltas = {};
  if (!option || !option.tags) return deltas;
  const points = option.points ?? 25;
  for (const tag of option.tags) deltas[tag] = (deltas[tag] || 0) + points;
  return deltas;
}

export function average(values) {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function answerIndex(answers, id) {
  const index = answers[id];
  if (!Number.isInteger(index)) {
    throw new Error(`Question ${id} needs an answer before it can be scored.`);
  }
  return index;
}

function hasFlag(id, answers, flag) {
  const question = QUESTION_BY_ID.get(id);
  const option = question.options[answerIndex(answers, id)];
  return Boolean(option && option.flags && option.flags.includes(flag));
}

export function cciLabel(rounded) {
  if (rounded >= 75) return "Ready to launch";
  if (rounded >= 55) return "Ready with support";
  return "Build your foundation first";
}

export function bandFor(score) {
  if (score >= 80) return "Strong fit";
  if (score >= 65) return "Good fit";
  if (score >= 50) return "Possible with development";
  return "Explore with caution";
}

export function successPotential(fit, cci, penalty, bonus) {
  return clamp(Math.round(0.65 * fit + 0.35 * cci - penalty + bonus), 15, 92);
}

// The band directly under a time, money, or runway requirement is half-met.
// A technology gate is half-met at halfway to the threshold.
export function gateStatus(gate, ctx, scores) {
  if (gate.type === "phys") {
    if (!ctx.physLimit) return "met";
    return gate.half ? "half" : "unmet";
  }
  if (gate.type === "tec") {
    const score = scores.TEC ?? 0;
    if (score >= gate.min) return "met";
    if (score >= gate.min / 2) return "half";
    return "unmet";
  }
  if (gate.type === "time") {
    const metAt = { 5: 1, 10: 2, 20: 3 }[gate.hours];
    if (ctx.timeIndex >= metAt) return "met";
    if (ctx.timeIndex === metAt - 1) return "half";
    return "unmet";
  }
  if (gate.type === "capital") {
    if (gate.level === "50k") {
      if (ctx.capitalIndex >= 4) return "met";
      if (ctx.capitalIndex === 3) return "half";
      return "unmet";
    }
    if (ctx.capitalIndex >= 2) return "met";
    if (ctx.capitalIndex === 1) return "half";
    return "unmet";
  }
  if (gate.type === "runway") {
    const metAt = gate.months >= 6 ? 3 : 2;
    if (ctx.runwayIndex >= metAt) return "met";
    if (ctx.runwayIndex === metAt - 1) return "half";
    return "unmet";
  }
  return "met";
}

export function gateNote(gate, status) {
  if (status === "met") return "";
  const half = status === "half";
  if (gate.type === "phys") {
    return half
      ? "This can be physical. Your limits mean a lighter version."
      : "Your answers say physically demanding work is a poor fit right now.";
  }
  if (gate.type === "tec") {
    return half
      ? "A bit more ease with technology would make this steadier."
      : "It helps to be more at ease with technology than your answers show today.";
  }
  if (gate.type === "time") {
    return half
      ? "You are close on hours. The score allows for that."
      : "This path wants more hours than you named.";
  }
  if (gate.type === "capital" && gate.level === "50k") {
    return half
      ? "A full franchise often asks for more than $50,000. Your range is close enough to explore carefully."
      : "This usually asks for more than $50,000 to start. You named less.";
  }
  if (gate.type === "capital") {
    return half
      ? "A few hundred dollars set aside would make the start cleaner."
      : "This is easier with at least $500 set aside. You named less.";
  }
  if (gate.type === "runway") {
    return half
      ? "The pay may come a little slower than you hoped."
      : "This path usually takes longer to pay than your timeline.";
  }
  return "";
}

export function penaltyFrom(statuses) {
  let penalty = 0;
  for (const status of statuses) {
    if (status === "unmet") penalty += 12;
    else if (status === "half") penalty += 6;
  }
  return Math.min(24, penalty);
}

export function bonusPoints(bonus, ctx) {
  if (!bonus) return 0;
  if (bonus.type === "runwayUnder" && ctx.runwayIndex <= 1) return bonus.points;
  if (bonus.type === "legacyAtLeast" && ctx.legacyIndex >= bonus.index) return bonus.points;
  return 0;
}

function resolveSpec(spec, bag) {
  if (spec === "PROVEN") return { code: "PROVEN", score: clamp(100 - (bag.IND ?? 0), 0, 100) };
  if (spec && typeof spec === "object" && spec.best) {
    let code = spec.best[0];
    for (const candidate of spec.best) {
      if ((bag[candidate] ?? 0) > (bag[code] ?? 0)) code = candidate;
    }
    return { code, score: bag[code] ?? 0 };
  }
  return { code: spec, score: bag[spec] ?? 0 };
}

export function expandDrivers(candidate, bag) {
  const groups = [
    [candidate.primary, 3],
    [candidate.supporting, 2],
    [candidate.light, 1],
  ];
  const drivers = [];
  for (const [specs, weight] of groups) {
    for (const spec of specs) {
      drivers.push({ ...resolveSpec(spec, bag), weight });
    }
  }
  const primary = drivers.filter((driver) => driver.weight === 3);
  const primaryAvg = average(primary.map((driver) => driver.score));
  return { drivers, primaryAvg };
}

export function fitOf(drivers) {
  let weight = 0;
  let weighted = 0;
  for (const driver of drivers) {
    weight += driver.weight;
    weighted += driver.weight * driver.score;
  }
  return weight ? weighted / weight : 0;
}

export function whySentence(name, drivers) {
  const byContribution = [...drivers].sort(
    (a, b) => b.weight * b.score - a.weight * a.score || a.code.localeCompare(b.code)
  );
  const unique = [];
  for (const driver of byContribution) {
    if (!unique.some((item) => item.code === driver.code)) unique.push(driver);
    if (unique.length === 2) break;
  }
  const [first, second] = unique;
  const lowest = [...drivers].sort(
    (a, b) => a.score - b.score || a.weight - b.weight || a.code.localeCompare(b.code)
  )[0];
  const fit = joinFit(first, second);
  const build = DRIVER_LANGUAGE[lowest.code].build;
  return `${name} fits ${fit}. Building ${build} would strengthen it.`;
}

function joinFit(first, second) {
  if (!second) {
    const only = DRIVER_LANGUAGE[first.code];
    return only.gift ? `your ${only.fit} gift` : `your ${only.fit}`;
  }
  const a = DRIVER_LANGUAGE[first.code];
  const b = DRIVER_LANGUAGE[second.code];
  if (a.gift && b.gift) return `your ${a.fit} and ${b.fit} gifts`;
  if (a.gift) return `your ${a.fit} gift and your ${b.fit}`;
  if (b.gift) return `your ${b.fit} gift and your ${a.fit}`;
  return `your ${a.fit} and your ${b.fit}`;
}

export function rankCandidates(list) {
  const ranked = list.slice().sort(
    (a, b) => b.score - a.score || b.primaryAvg - a.primaryAvg || a.name.localeCompare(b.name)
  );
  let moved = true;
  let passes = 0;
  while (moved && passes < ranked.length * ranked.length) {
    moved = false;
    passes += 1;
    for (let index = 0; index < ranked.length - 1; index += 1) {
      const higher = ranked[index];
      const lower = ranked[index + 1];
      if (Math.abs(higher.score - lower.score) <= 2 && lower.primaryAvg > higher.primaryAvg) {
        ranked[index] = lower;
        ranked[index + 1] = higher;
        moved = true;
      }
    }
  }
  return ranked;
}

export function applyStartNow(ranked) {
  const top = ranked.slice(0, 3);
  if (top.length < 3) return top;
  if (top.some((candidate) => candidate.penalty === 0)) return top;
  const open = ranked.find((candidate) => candidate.penalty === 0);
  if (!open || top.some((candidate) => candidate.id === open.id)) return top;
  return [top[0], top[1], open];
}

function scoreList(catalog, bag, ctx, cci) {
  return catalog.map((candidate) => {
    const { drivers, primaryAvg } = expandDrivers(candidate, bag);
    const statuses = (candidate.gates || []).map((gate) => gateStatus(gate, ctx, bag));
    const penalty = penaltyFrom(statuses);
    const bonus = bonusPoints(candidate.bonus, ctx);
    const fit = fitOf(drivers);
    const score = successPotential(fit, cci, penalty, bonus);
    const notes = (candidate.gates || [])
      .map((gate, index) => gateNote(gate, statuses[index]))
      .filter(Boolean);
    return {
      id: candidate.id,
      name: candidate.name,
      detail: candidate.detail,
      path: candidate.path || "",
      score,
      band: bandFor(score),
      why: whySentence(candidate.name, drivers),
      notes,
      penalty,
      bonus,
      primaryAvg,
      firstStep: candidate.firstStep || "",
    };
  });
}

function optionLabel(answers, id) {
  const question = QUESTION_BY_ID.get(id);
  return question.options[answerIndex(answers, id)].label;
}

function buildGuards(answers, dimensions, tags, topSystemId) {
  const guards = [];
  const push = (id) => guards.push({ id, text: GUARD_TEXT[id] });
  if (hasFlag(64, answers, "G_TEMPER")) push("temper");
  if ((dimensions.SRV >= 75 && dimensions.ENR < 50) || hasFlag(13, answers, "THIN_REST")) push("burnout");
  if (hasFlag(53, answers, "G_OVERCOMMIT") || (hasFlag(12, answers, "FULL_PLATE") && dimensions.ORD < 50)) {
    push("overcommit");
  }
  if (hasFlag(53, answers, "G_BOUNDARY") || (tags.CARE >= 75 && dimensions.RES < 50)) push("boundaries");
  if (hasFlag(51, answers, "OFTEN_ALONE") && hasFlag(58, answers, "RARE_CALLS")) push("connection");
  if (dimensions.CHG >= 85 && dimensions.ORD < 45) push("shiny");
  if (answerIndex(answers, 99) === 0 && topSystemId !== "parttime") push("urgency");
  if (hasFlag(53, answers, "G_BLUNT")) push("blunt");
  if (hasFlag(53, answers, "G_QUIET")) push("quiet");
  if (hasFlag(53, answers, "G_STUBBORN")) push("stubborn");
  return guards;
}

export function scoreAssessment(answers, meta = {}) {
  const byId = {};
  let scaledTop = 0;
  let scaledCount = 0;
  for (const question of QUESTIONS) {
    if (question.type !== "scaled") continue;
    scaledCount += 1;
    const index = answerIndex(answers, question.id);
    byId[question.id] = scaledValue(question, index);
    if (index === question.options.length - 1) scaledTop += 1;
  }

  const dimensions = {};
  for (const [code, ids] of Object.entries(DIMENSIONS)) {
    dimensions[code] = average(ids.map((id) => byId[id]));
  }

  const styles = {};
  for (const [code, ids] of Object.entries(STYLES)) {
    styles[code] = average(ids.map((id) => byId[id]));
  }
  if (hasFlag(60, answers, "IND_PLUS")) styles.IND = Math.min(100, styles.IND + 10);

  const rawTags = {};
  const tagAdjustments = {};
  for (const question of QUESTIONS) {
    const index = answerIndex(answers, question.id);
    const deltas = tagDeltaFor(question, index);
    for (const [tag, points] of Object.entries(deltas)) {
      if (points < 0) tagAdjustments[tag] = (tagAdjustments[tag] || 0) + points;
      else rawTags[tag] = Math.min(100, (rawTags[tag] || 0) + points);
    }
  }
  for (const [tag, points] of Object.entries(tagAdjustments)) {
    rawTags[tag] = (rawTags[tag] || 0) + points;
  }

  const tags = {};
  for (const code of Object.keys(TAGS)) tags[code] = clamp(rawTags[code] || 0, 0, 100);
  tags.SHARE = clamp(styles.SHR, 0, 100);
  tags.SELL = clamp((rawTags.SELL || 0) + (100 - styles.SHR) / 2, 0, 100);
  tags.ANIMAL = clamp((rawTags.ANIMAL || 0) + (100 - styles.PPL) / 2, 0, 100);

  const cci = average(["CHG", "LRN", "INI", "RES", "ENR", "MND"].map((code) => dimensions[code]));
  const cciRounded = Math.round(cci);
  const bag = { ...dimensions, ...styles, ...tags };
  const ctx = {
    timeIndex: answerIndex(answers, 4),
    capitalIndex: answerIndex(answers, 5),
    runwayIndex: answerIndex(answers, 99),
    legacyIndex: answerIndex(answers, 98),
    physLimit: hasFlag(9, answers, "PHYS") || hasFlag(11, answers, "PHYS"),
  };

  const rankedSystems = rankCandidates(scoreList(SYSTEMS, bag, ctx, cci));
  const systems = applyStartNow(rankedSystems).map(finishPick);
  const industries = rankCandidates(scoreList(INDUSTRIES, bag, ctx, cci)).slice(0, 3).map(finishPick);
  const services = rankCandidates(scoreList(SERVICES, bag, ctx, cci)).slice(0, 3).map(finishPick);

  const gifts = giftList(dimensions, tags);
  const refine = CORE_DIMENSIONS
    .filter((code) => dimensions[code] >= 55 && dimensions[code] <= 69)
    .map((code) => ({ code, name: DIMENSION_NAMES[code], score: Math.round(dimensions[code]) }))
    .sort((a, b) => a.score - b.score || a.name.localeCompare(b.name));
  const improve = CORE_DIMENSIONS
    .filter((code) => dimensions[code] < 55)
    .map((code) => ({
      code,
      name: DIMENSION_NAMES[code],
      score: Math.round(dimensions[code]),
      action: IMPROVE_ACTIONS[code],
    }))
    .sort((a, b) => a.score - b.score || a.name.localeCompare(b.name))
    .slice(0, 3);

  const topTag = topGift(tags);
  const guards = buildGuards(answers, dimensions, tags, systems[0] ? systems[0].id : "");
  const industryName = industries[0] ? industries[0].name : "your top industry";
  const serviceName = services[0] ? services[0].name : "your top service";
  const strongest = systems[0] && industries[0] && services[0]
    ? `Your strongest path: ${industries[0].name.toLowerCase()}, through ${systems[0].path}, offering ${services[0].name.toLowerCase()}.`
    : "";

  return {
    dimensions,
    styles,
    tags,
    cci,
    cciRounded,
    cciLabel: cciLabel(cciRounded),
    honesty: scaledCount > 0 && scaledTop / scaledCount > 0.85,
    gifts,
    refine,
    improve,
    guards,
    systems,
    industries,
    services,
    all: {
      systems: rankedSystems.map(finishPick),
      industries: rankCandidates(scoreList(INDUSTRIES, bag, ctx, cci)).map(finishPick),
      services: rankCandidates(scoreList(SERVICES, bag, ctx, cci)).map(finishPick),
    },
    strongest,
    topTag,
    context: {
      name: (meta.name || "").trim(),
      physLimit: ctx.physLimit,
      labels: {
        start: optionLabel(answers, 1),
        pull: optionLabel(answers, 2),
        urgency: optionLabel(answers, 3),
        time: optionLabel(answers, 4),
        capital: optionLabel(answers, 5),
        peak: optionLabel(answers, 8),
        learn: optionLabel(answers, 24),
        room: optionLabel(answers, 25),
        income: optionLabel(answers, 97),
        legacy: optionLabel(answers, 98),
        runway: optionLabel(answers, 99),
        goal: optionLabel(answers, 100),
      },
    },
    names: { industry: industryName, service: serviceName },
  };
}

function finishPick(candidate) {
  return {
    id: candidate.id,
    name: candidate.name,
    detail: candidate.detail,
    path: candidate.path,
    score: candidate.score,
    band: candidate.band,
    why: candidate.why,
    notes: candidate.notes,
    penalty: candidate.penalty,
    primaryAvg: candidate.primaryAvg,
    firstStep: candidate.firstStep,
  };
}

function giftList(dimensions, tags) {
  const pool = [];
  for (const [code, score] of Object.entries(dimensions)) {
    if (score >= 70) {
      pool.push({
        kind: "dimension",
        code,
        score,
        name: DIMENSION_NAMES[code],
        line: "",
      });
    }
  }
  for (const [code, score] of Object.entries(tags)) {
    if (score >= 70) {
      const tag = TAGS[code];
      pool.push({
        kind: "tag",
        code,
        score,
        name: tag.report,
        clause: tag.clause,
        line: "",
      });
    }
  }
  return pool
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, 5)
    .map((gift) => ({ ...gift, score: Math.round(gift.score) }));
}

function topGift(tags) {
  let best = null;
  for (const [code, score] of Object.entries(tags)) {
    if (!best || score > best.score || (score === best.score && code < best.code)) {
      best = { code, score, ...TAGS[code] };
    }
  }
  if (!best || best.score < 25) return null;
  return { ...best, score: Math.round(best.score) };
}

export function fillFirstStep(template, industry, service) {
  return template
    .replaceAll("{industry}", industry.toLowerCase())
    .replaceAll("{service}", service.toLowerCase());
}
