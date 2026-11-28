// Local rhythm: streaks, daily notes, and the 30/60/90 clock.
// Nothing here leaves the device.

export const PAUSE_LINES = [
  "You were made with purpose. Keep going.",
  "That took honesty. Honesty is how a next season starts.",
  "Nothing you just answered is wasted. It is information, and it is yours.",
  "You have already lived through change. This is just naming it.",
  "A clear look at yourself is a brave thing. Take a breath.",
  "You are not behind. You are right on time for your own life.",
  "What you are good at has been showing up for years. Now it has a name.",
  "Steady beats perfect. You are being steady.",
  "The second half of a life can be the most useful half.",
  "You do not have to become someone else. You get to aim what you already are.",
  "One honest answer at a time. That is the whole method.",
  "Ten questions from here, this becomes a map you can walk.",
  "Your people, your pace, and your gifts are all allowed to count.",
  "What you are uncovering was in you all along.",
];

export const DAILY_NOTES = [
  "You were made with purpose. Today only asks for the next honest step.",
  "A long career is not a closed door. It is a set of tools you get to pick up again.",
  "Rest is part of the work. Protect it before you add anything.",
  "The people who love you are allowed to be part of this decision.",
  "You do not need a new personality. You need a true aim.",
  "Small faithfulness beats a big announcement.",
  "What you want is allowed to be specific.",
  "There is no time to waste, and there is no prize for panic.",
  "Your experience is not expired. It is seasoned.",
  "One conversation with someone already doing the work will teach you more than another week of wondering.",
  "You can be a beginner without being a fool. Beginners ask, then try.",
  "Money is a tool in this season, not a verdict on your life.",
  "Leave one evening for the people you stayed for.",
  "Finish the thing in front of you. The next idea can wait its turn.",
  "Hope is a discipline. Practice it in a small way today.",
  "You have helped other people through change. You may use some of that kindness on yourself.",
  "A clear no is a gift. It makes room for the right yes.",
  "Your word is still a currency. Spend it carefully.",
  "The second half of life can be the most generous half.",
  "Do not wait to feel ready. Get ready by doing one small piece.",
  "What lights you up is information. Take it seriously.",
  "You can change your work without abandoning your people.",
  "Steady is a kind of courage.",
  "Ask for the help you would gladly give someone else.",
  "A good plan fits your real week, not an imaginary one.",
  "You are allowed to want more and still be grateful.",
  "The map is not the walk. Take one step on it today.",
  "Nothing you learned in those long years is wasted if you aim it.",
];

export const PRACTICES = {
  CHG: "Do one small thing outside your usual routine today. Then write one sentence about what you noticed.",
  LRN: "Give 15 minutes to one skill tied to the service at the top of your roadmap.",
  INI: "Write three small goals for the rest of this week. Check one off before you sleep.",
  TEC: "Learn one move in a tool you already have: a video call, a calendar reminder, or a post you do not have to publish.",
  ENR: "Protect rest first. Take one short walk, then stop while you still could have gone farther.",
  RES: "Think of one recent no. Write the single lesson it gave you.",
  ORD: "Open the one calendar you trust and look at tomorrow for five quiet minutes.",
  COM: "Explain what you are considering in thirty seconds to one person, and ask what they heard.",
  GIFT: "Use your strongest gift on purpose today. One fix, one explanation, or one kind conversation counts.",
  DEFAULT: "Read today's note twice. Then do one small thing it suggests. That is enough.",
};

export function pad(number) {
  return String(number).padStart(2, "0");
}

export function dateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function prevKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() - 1);
  return dateKey(date);
}

export function nextKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + 1);
  return dateKey(date);
}

export function weekdayLetter(key) {
  const [year, month, day] = key.split("-").map(Number);
  return ["S", "M", "T", "W", "T", "F", "S"][new Date(year, month - 1, day).getDay()];
}

export function recentDays(todayKeyValue, count = 7) {
  const keys = [];
  let cursor = todayKeyValue;
  for (let index = 0; index < count; index += 1) {
    keys.push(cursor);
    cursor = prevKey(cursor);
  }
  return keys.reverse();
}

export function streakCount(dates, todayKeyValue) {
  const have = new Set(dates);
  let cursor = todayKeyValue;
  if (!have.has(cursor)) {
    const yesterday = prevKey(cursor);
    if (!have.has(yesterday)) return 0;
    cursor = yesterday;
  }
  let count = 0;
  while (have.has(cursor)) {
    count += 1;
    cursor = prevKey(cursor);
  }
  return count;
}

export function bestStreak(dates) {
  const unique = [...new Set(dates)].sort();
  let best = 0;
  let run = 0;
  let previous = null;
  for (const key of unique) {
    run = previous && nextKey(previous) === key ? run + 1 : 1;
    previous = key;
    if (run > best) best = run;
  }
  return best;
}

export function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

export function noteForDate(date) {
  const index = (dayOfYear(date) - 1 + DAILY_NOTES.length) % DAILY_NOTES.length;
  return DAILY_NOTES[index];
}

export function planDayNumber(completedAtMs, today) {
  const start = new Date(completedAtMs);
  const from = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const to = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((to - from) / 86400000) + 1;
}

export function planPhase(dayNumber) {
  if (dayNumber <= 30) return { id: "explore", name: "Explore", range: "Days 1 to 30" };
  if (dayNumber <= 60) return { id: "test", name: "Test", range: "Days 31 to 60" };
  if (dayNumber <= 90) return { id: "commit", name: "Commit", range: "Days 61 to 90" };
  return { id: "beyond", name: "Keep going", range: "After day 90" };
}
