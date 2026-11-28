// The 100 questions. Codes, tags, and flags are never shown to participants.
// Option order is the order a person sees, from the framework.

function choice(label, extra) {
  const option = { label };
  if (!extra) return option;
  if (extra.tags) option.tags = extra.tags;
  if (extra.flags) option.flags = extra.flags;
  if (extra.points != null) option.points = extra.points;
  if (extra.marker) option.marker = extra.marker;
  return option;
}

function item(id, part, text, type, codes, options) {
  return { id, part, text, type, codes, options };
}

const s = (id, part, text, codes, labels, extra = {}) =>
  item(
    id,
    part,
    text,
    "scaled",
    codes,
    labels.map((label, index) => choice(label, extra[index]))
  );

const c = (id, part, text, codes, labels, extra = {}) =>
  item(
    id,
    part,
    text,
    "choice",
    codes,
    labels.map((label, index) => choice(label, extra[index]))
  );

const x = (id, part, text, codes, labels) =>
  item(
    id,
    part,
    text,
    "context",
    codes,
    labels.map((label) => choice(label))
  );

export const PARTS = [
  { id: 1, name: "Where You Stand Today" },
  { id: 2, name: "Energy, Pace and Limits" },
  { id: 3, name: "Openness to Change" },
  { id: 4, name: "How You Learn" },
  { id: 5, name: "Initiative and Drive" },
  { id: 6, name: "You and Technology" },
  { id: 7, name: "How People Respond to You" },
  { id: 8, name: "How You Communicate" },
  { id: 9, name: "Temperament and Outlook" },
  { id: 10, name: "Rejection, Mistakes and Bouncing Back" },
  { id: 11, name: "Natural Abilities and Problem Solving" },
  { id: 12, name: "Order and Daily Habits" },
  { id: 13, name: "What Lights You Up" },
  { id: 14, name: "Money, Time and Legacy" },
];

export const QUESTIONS = [
  x(1, 1, "Which best describes your work life right now?", ["START"], [
    "Working full-time and want a way out",
    "Working full-time and want something on the side",
    "Part-time or semi-retired",
    "Recently retired or between jobs",
    "Already running something of my own",
  ]),
  x(2, 1, "How long have you felt it was time for something new?", ["PULL"], [
    "I'm not sure I do",
    "Less than a year",
    "1 to 3 years",
    "3 to 5 years",
    "More than 5 years",
  ]),
  x(3, 1, "When do you want your next season to start?", ["URGENCY"], [
    "Just exploring for now",
    "Within 2 years",
    "Within a year",
    "Within 6 months",
    "Right now",
  ]),
  x(4, 1, "How many hours a week could you realistically give to something new?", ["TIME"], [
    "Under 5",
    "5 to 10",
    "10 to 20",
    "20 to 30",
    "More than 30",
  ]),
  x(5, 1, "If a path made sense, how much could you set aside to get started?", ["CAPITAL"], [
    "Nothing right now",
    "Under $500",
    "$500 to $5,000",
    "$5,000 to $50,000",
    "More than $50,000",
  ]),
  s(6, 1, "How does your household feel about you starting something new?", ["CHG"], [
    "Strongly against it",
    "Uneasy",
    "Neutral or don't know yet",
    "Supportive",
    "Fully on board and ready to help",
  ]),

  s(7, 2, "How would you describe your energy on a typical day?", ["ENR"], [
    "Low most of the day",
    "Up and down",
    "Steady but limited",
    "Good",
    "High, I outlast most people",
  ]),
  x(8, 2, "When is your best energy?", ["PEAK"], [
    "Early morning",
    "Late morning",
    "Afternoon",
    "Evening",
    "Late night",
  ]),
  s(
    9,
    2,
    "Do any physical or emotional limits currently shape how much you can take on? No details needed.",
    ["ENR"],
    ["Significantly", "Somewhat", "A little", "Not really"],
    { 0: { flags: ["PHYS"] }, 1: { flags: ["PHYS"] } }
  ),
  s(
    10,
    2,
    "On a free afternoon, are you more likely to sit on the couch, take a walk or work around the house?",
    ["ENR"],
    [
      "Rest on the couch",
      "Watch something or scroll",
      "Run errands or visit someone",
      "Take a walk or exercise",
      "Work on a project around the house",
    ],
    { 4: { tags: ["HANDS"] } }
  ),
  s(
    11,
    2,
    "How do you feel about physically demanding work, like long days on your feet or lifting?",
    ["ENR"],
    [
      "I need to avoid it",
      "Short stretches only",
      "Fine in moderation",
      "Comfortable with it",
      "I prefer active work",
    ],
    { 0: { flags: ["PHYS"] }, 1: { flags: ["PHYS"] } }
  ),
  s(
    12,
    2,
    "How many commitments can you carry before you feel stretched?",
    ["ENR"],
    ["One", "Two", "Three or four", "Five or more", "I thrive on a full plate"],
    { 4: { flags: ["FULL_PLATE"] } }
  ),
  s(
    13,
    2,
    "How well do you rest and recharge each week?",
    ["ENR"],
    ["Hardly at all", "A little, not enough", "Some", "Regularly", "I protect my rest well"],
    { 0: { flags: ["THIN_REST"] }, 1: { flags: ["THIN_REST"] } }
  ),

  s(14, 3, "How willing are you to change how you earn a living?", ["CHG"], [
    "Not willing",
    "Only if I'm forced",
    "Somewhat",
    "Willing",
    "Eager",
  ]),
  s(15, 3, "When someone shows you a brand-new concept, what is your first reaction?", ["CHG"], [
    "I doubt it",
    "I wait for others to try it first",
    "I listen politely",
    "I get curious and ask questions",
    "I want to try it right away",
  ]),
  s(16, 3, "How open are you to ideas that challenge what you were taught about work and money?", ["CHG"], [
    "Closed",
    "Hesitant",
    "Depends on who says it",
    "Open",
    "Very open",
  ]),
  s(17, 3, "How do you feel about leaving your comfort zone?", ["CHG"], [
    "I avoid it",
    "Only when I must",
    "Uneasy, but I do it",
    "Usually fine",
    "I go looking for it",
  ]),
  s(18, 3, "How would you handle income that goes up and down month to month?", ["CHG"], [
    "It would keep me up at night",
    "I'd struggle",
    "I could manage with a plan",
    "Fine with a cushion saved",
    "It wouldn't bother me",
  ]),
  s(19, 3, "Do you still dream of a better future?", ["CHG"], [
    "Rarely anymore",
    "Sometimes, but I push it away",
    "Sometimes",
    "Often",
    "Constantly, and I can see it",
  ]),
  s(20, 3, "How have you handled big changes in the past, like a move, a new job or a loss?", ["CHG"], [
    "Poorly",
    "I got through it",
    "Better than I expected",
    "Well",
    "I usually help others through it",
  ]),
  s(21, 3, "If friends questioned your new direction, what would you do?", ["CHG"], [
    "Stop",
    "Slow down",
    "Keep going quietly",
    "Keep going and explain my reasons",
    "Use it as fuel",
  ]),

  s(22, 4, "How willing are you to learn something completely new at this stage of life?", ["LRN"], [
    "Not willing",
    "A little",
    "If it's easy",
    "Willing",
    "Hungry to learn",
  ]),
  s(23, 4, "When did you last learn a new skill on purpose?", ["LRN"], [
    "I can't remember",
    "Years ago",
    "Within the last few years",
    "This year",
    "I'm learning something now",
  ]),
  c(
    24,
    4,
    "How do you learn best?",
    ["LEARN_STYLE"],
    [
      "Watching videos",
      "Reading books or guides",
      "Live sessions with a teacher",
      "Doing it hands-on",
      "Talking it through with someone",
    ],
    {
      0: { marker: "VIDEO" },
      1: { marker: "READ" },
      2: { marker: "LIVE" },
      3: { marker: "DOING" },
      4: { marker: "TALK" },
    }
  ),
  c(
    25,
    4,
    "Which room keeps you most engaged?",
    ["ROOM"],
    [
      "Theatre style, listening to a speaker",
      "Classroom with discussion",
      "Tutorial videos at my own pace",
      "One-on-one mentoring",
      "Small-group workshop",
    ],
    {
      0: { marker: "THEATRE" },
      1: { marker: "CLASSROOM" },
      2: { marker: "TUTORIAL" },
      3: { marker: "MENTOR" },
      4: { marker: "WORKSHOP" },
    }
  ),
  s(26, 4, "How long can you stay focused when learning something new?", ["LRN"], [
    "Under 10 minutes",
    "10 to 20 minutes",
    "20 to 45 minutes",
    "About an hour",
    "More than an hour",
  ]),
  s(27, 4, "When something new confuses you, what do you do?", ["LRN"], [
    "Give up",
    "Wait for someone to explain it",
    "Ask for help",
    "Look it up and try again",
    "Keep at it until I master it",
  ]),
  s(28, 4, "How do you feel about being a beginner again?", ["LRN"], [
    "Embarrassed",
    "Uncomfortable",
    "Okay if no one is watching",
    "Fine",
    "I enjoy it",
  ]),
  s(29, 4, "Would you rather follow a proven step-by-step system or figure it out your own way?", ["IND"], [
    "Follow a proven system exactly",
    "Follow a system and adjust it a little",
    "A mix of both",
    "Mostly my own way",
    "Entirely my own way",
  ]),
  c(
    30,
    4,
    "How do you best remember what you learn?",
    [],
    [
      "Writing it down",
      "Teaching it to someone else",
      "Practicing it right away",
      "Hearing it more than once",
      "Drawing it out or mapping it",
    ],
    {
      0: { tags: ["ORGANIZE"] },
      1: { tags: ["TEACH"] },
      2: { tags: ["HANDS"] },
      3: { tags: ["CONNECT"] },
      4: { tags: ["CREATE"] },
    }
  ),

  s(31, 5, "How easily do you start things without being told?", ["INI"], [
    "I wait to be asked",
    "I need a push",
    "Sometimes",
    "Usually",
    "Always, I'm a self-starter",
  ]),
  s(32, 5, "When you start a project, how often do you finish it?", ["INI", "ORD"], [
    "Rarely",
    "Sometimes",
    "About half the time",
    "Most of the time",
    "Almost always",
  ]),
  s(
    33,
    5,
    "In your working years, were you more likely to get let go or promoted?",
    ["INI"],
    [
      "Let go more than once",
      "Let go once",
      "Stayed about the same",
      "Promoted once or twice",
      "Promoted often or asked to lead",
    ],
    { 4: { tags: ["LEAD"] } }
  ),
  s(34, 5, "How do you respond to a deadline?", ["INI"], [
    "I often miss it",
    "Last-minute rush",
    "On time, barely",
    "On time, steady pace",
    "Early",
  ]),
  s(35, 5, "If no one checked on you, how productive would you be?", ["INI"], [
    "Not very",
    "Some days",
    "Fairly",
    "Very",
    "More than when someone is watching",
  ]),
  s(36, 5, "How often do you set personal goals and write them down?", ["INI"], [
    "Never",
    "Rarely",
    "Once a year",
    "Every few months",
    "Weekly or daily",
  ]),
  s(
    37,
    5,
    "When a problem shows up at work or home, do you lead in solving it?",
    ["INI", "PRB"],
    ["I stay out of it", "I help if asked", "I offer ideas", "I jump in", "I'm usually the one who takes charge"],
    { 4: { tags: ["LEAD"] } }
  ),
  s(38, 5, "How many times have you started something on your own, like a side business, project, club or ministry?", ["INI"], [
    "Never",
    "I've thought about it",
    "Once",
    "Two or three times",
    "Many times",
  ]),

  s(
    39,
    6,
    "How would you rate your understanding of technology?",
    ["TEC"],
    [
      "Very limited",
      "Basic, like email and texting",
      "Comfortable with apps and online shopping",
      "Confident with online tools and video calls",
      "Advanced, I build sites or edit video",
    ],
    { 4: { tags: ["TECH"] } }
  ),
  s(40, 6, "How comfortable are you on video calls like Zoom?", ["TEC"], [
    "Never used one",
    "Nervous",
    "Okay",
    "Comfortable",
    "I host them",
  ]),
  s(
    41,
    6,
    "How comfortable are you posting on social media?",
    ["TEC"],
    ["I don't use it", "I look but never post", "I post now and then", "I post regularly", "I create content others share"],
    { 4: { tags: ["CREATE"] } }
  ),
  s(42, 6, "If you had to learn a new app for work, how would it go?", ["TEC"], [
    "I'd need someone to do it for me",
    "Slowly, with lots of help",
    "Fine with a video or guide",
    "Quickly, on my own",
    "I'd end up teaching others",
  ]),
  s(43, 6, "How do you feel about earning or selling online?", ["TEC"], [
    "I don't trust it",
    "Nervous about it",
    "Open with guidance",
    "Interested",
    "Already doing it",
  ]),
  s(
    44,
    6,
    "Do people come to you for help with phones, computers or apps?",
    ["TEC"],
    ["Never", "Rarely", "Sometimes", "Often", "I'm the family tech support"],
    { 4: { tags: ["TECH"] } }
  ),

  s(45, 7, "Do people generally like you?", ["TRU"], [
    "Hard to say",
    "Some do",
    "Most do",
    "Nearly everyone",
    "People seem drawn to me",
  ]),
  s(
    46,
    7,
    "Do people trust you with private matters?",
    ["TRU"],
    ["Rarely", "Sometimes", "Often", "Very often", "I'm the one people confide in"],
    { 4: { tags: ["CARE"] } }
  ),
  s(47, 7, "When you call people, do they answer or call you back?", ["TRU"], [
    "Rarely",
    "Sometimes",
    "Usually",
    "Almost always",
    "They often call me first",
  ]),
  s(
    48,
    7,
    "Do people respect your opinion?",
    ["TRU"],
    [
      "They rarely ask for it",
      "Sometimes",
      "Often",
      "They usually ask before deciding",
      "People seek me out for it",
    ],
    { 4: { tags: ["LEAD"] } }
  ),
  s(
    49,
    7,
    "When you make eye contact with young children, do they usually smile back?",
    ["TRU"],
    ["Rarely", "Sometimes", "Often", "Almost always", "Kids gravitate to me"],
    { 4: { tags: ["TEACH"] } }
  ),
  s(
    50,
    7,
    "How often are you invited to events, gatherings or celebrations?",
    ["TRU", "SOC"],
    ["Rarely", "A few times a year", "About monthly", "Several times a month", "All the time"],
    { 4: { tags: ["CONNECT"] } }
  ),
  s(51, 7, "How often do you eat meals alone?", ["SOC"], [
    "Almost always",
    "Often",
    "About half the time",
    "Rarely",
    "Almost never",
  ], { 0: { flags: ["OFTEN_ALONE"] }, 1: { flags: ["OFTEN_ALONE"] } }),
  c(
    52,
    7,
    "What do people like most about you?",
    [],
    [
      "My kindness",
      "My reliability",
      "My sense of humor",
      "My wisdom",
      "My energy and enthusiasm",
      "My creativity",
    ],
    {
      0: { tags: ["CARE"] },
      1: { tags: ["ORGANIZE"] },
      2: { tags: ["CONNECT"] },
      3: { tags: ["LEAD"] },
      4: { tags: ["SELL"] },
      5: { tags: ["CREATE"] },
    }
  ),
  c(
    53,
    7,
    "What do people sometimes find hard about you?",
    [],
    [
      "I can be too blunt",
      "I'm quiet or hard to read",
      "I'm too busy to pin down",
      "I can be stubborn",
      "I'm too trusting and get taken advantage of",
      "Nothing comes to mind",
    ],
    {
      0: { flags: ["G_BLUNT"] },
      1: { flags: ["G_QUIET"] },
      2: { flags: ["G_OVERCOMMIT"] },
      3: { flags: ["G_STUBBORN"] },
      4: { flags: ["G_BOUNDARY"] },
      5: { flags: ["G_NONE"] },
    }
  ),
  s(
    54,
    7,
    "How many people could you call today who would genuinely help you?",
    ["TRU"],
    ["None", "1 or 2", "3 to 5", "6 to 15", "More than 15"],
    { 4: { tags: ["CONNECT"] } }
  ),

  s(55, 8, "What do you do best, listen or speak?", ["LST"], [
    "Mostly speak",
    "Lean toward speaking",
    "About equal",
    "Lean toward listening",
    "Mostly listen",
  ]),
  s(56, 8, "In a typical conversation, about how much of the time are you the one talking?", ["LST"], [
    "More than 80%",
    "About 65%",
    "About half",
    "About 35%",
    "Less than 20%",
  ]),
  s(
    57,
    8,
    "On an elevator with strangers, what do you usually do?",
    ["SOC"],
    ["Look at my phone", "Stay quiet", "Nod or smile", "Make small talk", "Start a real conversation before the doors open"],
    { 4: { tags: ["CONNECT"] } }
  ),
  s(
    58,
    8,
    "How often do you phone people just to check on them?",
    ["SOC"],
    ["Never", "Rarely", "About monthly", "Weekly", "Most days"],
    { 0: { flags: ["RARE_CALLS"] }, 1: { flags: ["RARE_CALLS"] }, 4: { tags: ["CARE"] } }
  ),
  c(
    59,
    8,
    "What kind of human interaction motivates you most?",
    [],
    [
      "A one-on-one heart-to-heart",
      "A small team working toward a goal",
      "Speaking to a room",
      "Helping a customer find the right fit",
      "Working quietly with occasional check-ins",
    ],
    {
      0: { tags: ["CARE"] },
      1: { tags: ["TEAM"] },
      2: { tags: ["LEAD"] },
      3: { tags: ["SELL"] },
      4: { tags: ["SOLO"] },
    }
  ),
  c(
    60,
    8,
    "Which approach shuts your creativity off fastest?",
    [],
    [
      "Being micromanaged",
      "Constant pressure to sell",
      "Rigid rules and paperwork",
      "Working alone too long",
      "Chaos with no plan",
    ],
    {
      0: { flags: ["IND_PLUS"] },
      1: { tags: ["SELL"], points: -25 },
      2: { tags: ["CREATE"] },
      3: { tags: ["TEAM"] },
      4: { tags: ["ORGANIZE"] },
    }
  ),
  s(
    61,
    8,
    "How comfortable are you speaking in front of a group?",
    ["COM"],
    ["I avoid it", "Very nervous", "Okay if I'm prepared", "Comfortable", "I love it"],
    { 4: { tags: ["LEAD"] } }
  ),

  s(62, 9, "Would you call yourself more of an introvert or an extrovert?", ["SOC"], [
    "Strong introvert",
    "Lean introvert",
    "Both equally",
    "Lean extrovert",
    "Strong extrovert",
  ]),
  s(63, 9, "How friendly are you with people you've just met?", ["SOC", "TRU"], [
    "Reserved",
    "Polite",
    "Friendly",
    "Warm",
    "People feel at ease right away",
  ]),
  s(
    64,
    9,
    "How easily do you get angered or lose your temper?",
    ["MND"],
    ["Very easily", "Fairly easily", "Sometimes", "Rarely", "Almost never"],
    { 0: { flags: ["G_TEMPER"] }, 1: { flags: ["G_TEMPER"] } }
  ),
  s(65, 9, "Are you usually more pessimistic or optimistic?", ["MND"], [
    "Pessimistic",
    "Lean pessimistic",
    "Realistic",
    "Lean optimistic",
    "Optimistic",
  ]),
  s(
    66,
    9,
    "Do you tell jokes, or are you more on the serious side?",
    ["SOC"],
    ["Very serious", "Mostly serious", "Balanced", "Light-hearted", "I'm the one making everyone laugh"],
    { 4: { tags: ["CONNECT"] } }
  ),
  s(67, 9, "Given the choice, a party or a good book on the couch?", ["SOC"], [
    "The book, every time",
    "Usually the book",
    "Depends on the day",
    "Usually the party",
    "The party, every time",
  ]),
  s(
    68,
    9,
    "How patient are you with people who learn more slowly than you?",
    ["SRV"],
    ["Not patient", "A little", "Fairly", "Very", "It's one of my gifts"],
    { 4: { tags: ["TEACH"] } }
  ),
  s(
    69,
    9,
    "How much does your faith or sense of purpose guide your decisions?",
    ["MND"],
    ["Not much", "A little", "Somewhat", "A lot", "It's at the center of everything"],
    { 4: { tags: ["PURPOSE"] } }
  ),

  s(70, 10, "How do you handle rejection?", ["RES"], [
    "It crushes me for days",
    "It takes me a while",
    "It stings, then I move on",
    "Brief disappointment",
    "I learn from it and keep going",
  ]),
  s(
    71,
    10,
    "How do you handle your own mistakes?",
    ["RES"],
    ["Hide them", "Beat myself up", "Fix them quietly and move on", "Own it and fix it", "Own it, fix it and share the lesson"],
    { 4: { tags: ["TEACH"] } }
  ),
  s(
    72,
    10,
    "If you invited 10 people to try something and 8 said no, what would you do?",
    ["RES"],
    ["Quit", "Doubt myself", "Try a few more people", "Ask 10 more", "Learn from the 2 yeses and ask 50 more"],
    { 4: { tags: ["SELL"] } }
  ),
  s(73, 10, "How do you take criticism?", ["RES"], [
    "I get defensive",
    "It hurts",
    "Depends on who it's from",
    "I listen and consider it",
    "I ask for it",
  ]),
  s(74, 10, "After a setback, how long until you're moving forward again?", ["RES"], [
    "Months",
    "Weeks",
    "About a week",
    "A few days",
    "Same day",
  ]),
  s(
    75,
    10,
    "How do you handle someone who is upset with you?",
    ["RES"],
    ["Avoid them", "Get defensive", "Wait for it to blow over", "Talk it through", "Calm them down and solve it"],
    { 4: { tags: ["CARE"] } }
  ),

  s(76, 11, "Are you usually first to see the problems, the solutions or both?", ["PRB"], [
    "Neither, I go with the flow",
    "The problems",
    "The solutions",
    "Both, problems first",
    "Both, and I act on them",
  ]),
  c(
    77,
    11,
    "What kinds of problems do you naturally solve?",
    [],
    [
      "Broken things",
      "People problems and conflicts",
      "Money and numbers",
      "Plans and logistics",
      "Tech glitches",
      "Creative or design challenges",
    ],
    {
      0: { tags: ["HANDS"] },
      1: { tags: ["CARE"] },
      2: { tags: ["FIN"] },
      3: { tags: ["ORGANIZE"] },
      4: { tags: ["TECH"] },
      5: { tags: ["CREATE"] },
    }
  ),
  c(
    78,
    11,
    "What are you handy with?",
    [],
    [
      "Tools and repairs",
      "Cooking and hosting",
      "Computers and devices",
      "Numbers and paperwork",
      "Words and writing",
      "Nothing in particular",
    ],
    {
      0: { tags: ["HANDS"] },
      1: { tags: ["FOOD"] },
      2: { tags: ["TECH"] },
      3: { tags: ["FIN"] },
      4: { tags: ["CREATE"] },
      5: { flags: ["NONE"] },
    }
  ),
  c(
    79,
    11,
    "As a child, which did you enjoy most?",
    [],
    [
      "Puzzles",
      "Drawing or crafts",
      "Building blocks",
      "Playing school or store",
      "Caring for pets or younger kids",
      "Sports and outdoor games",
    ],
    {
      0: { tags: ["ANALYZE"] },
      1: { tags: ["CREATE"] },
      2: { tags: ["HANDS"] },
      3: { tags: ["TEACH", "SELL"] },
      4: { tags: ["CARE", "ANIMAL"] },
      5: { tags: ["LEAD", "WELL"] },
    }
  ),
  c(
    80,
    11,
    "In a school, which role would you most naturally hold?",
    [],
    [
      "Teacher",
      "Counselor",
      "Sports coach",
      "Custodian or facilities",
      "Principal or office manager",
      "Cafeteria or events",
    ],
    {
      0: { tags: ["TEACH"] },
      1: { tags: ["CARE"] },
      2: { tags: ["LEAD", "WELL"] },
      3: { tags: ["HANDS"] },
      4: { tags: ["ORGANIZE", "LEAD"] },
      5: { tags: ["FOOD", "CONNECT"] },
    }
  ),
  c(
    81,
    11,
    "What do people ask you to help with that others might pay for?",
    [],
    [
      "Fixing or building things",
      "Advice on a decision",
      "Planning trips or events",
      "Cooking or baking",
      "Caring for someone",
      "Tech, paperwork or money questions",
    ],
    {
      0: { tags: ["HANDS"] },
      1: { tags: ["LEAD", "ANALYZE"] },
      2: { tags: ["TRAVEL", "ORGANIZE"] },
      3: { tags: ["FOOD"] },
      4: { tags: ["CARE"] },
      5: { tags: ["TECH", "FIN"] },
    }
  ),
  c(
    82,
    11,
    "What do people compliment you on most?",
    [],
    [
      "My skill with my hands",
      "How I explain things",
      "How I make people feel",
      "How organized I am",
      "My ideas",
      "My energy and persuasion",
    ],
    {
      0: { tags: ["HANDS"] },
      1: { tags: ["TEACH"] },
      2: { tags: ["CARE"] },
      3: { tags: ["ORGANIZE"] },
      4: { tags: ["CREATE"] },
      5: { tags: ["SELL"] },
    }
  ),
  s(
    83,
    11,
    "When a group is stuck, what role do you take?",
    ["PRB"],
    ["I stay quiet", "I wait for a leader", "I offer one idea", "I suggest a plan", "I organize everyone and get it moving"],
    { 4: { tags: ["LEAD"] } }
  ),
  s(
    84,
    11,
    "How well do you explain things so others understand?",
    ["COM"],
    ["Poorly", "Okay", "Fairly well", "Well", "People say I make hard things simple"],
    { 4: { tags: ["TEACH"] } }
  ),

  s(85, 12, "Are you more organized or messy?", ["ORD"], [
    "Very messy",
    "Mostly messy",
    "In between",
    "Mostly organized",
    "Very organized",
  ]),
  s(86, 12, "Do you make your bed every morning?", ["ORD"], [
    "Never",
    "Rarely",
    "Some days",
    "Most days",
    "Every day",
  ]),
  s(87, 12, "Is your closet neat or messy?", ["ORD"], [
    "A disaster",
    "Messy",
    "Okay",
    "Neat",
    "Organized by type or color",
  ]),
  s(88, 12, "How do you keep track of appointments and tasks?", ["ORD"], [
    "I don't",
    "In my head",
    "Notes here and there",
    "One calendar or planner",
    "A calendar plus a to-do list I review",
  ]),
  s(89, 12, "How do you keep up with paperwork like receipts and bills?", ["ORD"], [
    "I avoid it",
    "It piles up",
    "I catch up when I have to",
    "I keep up monthly",
    "I track it weekly",
  ]),
  s(90, 12, "How do you treat a promise you've made?", ["ORD", "TRU"], [
    "I often forget",
    "I sometimes slip",
    "I usually keep it",
    "I almost always keep it",
    "My word is my bond",
  ]),

  c(
    91,
    13,
    "What turns the lightbulb on for you?",
    [],
    [
      "Figuring out how something works",
      "Seeing someone finally get it",
      "Making something with my hands",
      "Finding a better way to do it",
      "Connecting people who need each other",
      "Creating something new",
    ],
    {
      0: { tags: ["ANALYZE"] },
      1: { tags: ["TEACH"] },
      2: { tags: ["HANDS"] },
      3: { tags: ["ORGANIZE"] },
      4: { tags: ["CONNECT"] },
      5: { tags: ["CREATE"] },
    }
  ),
  s(
    92,
    13,
    "Do you enjoy serving others?",
    ["SRV"],
    ["Not really", "Sometimes", "Yes, in small doses", "Yes, often", "It's who I am"],
    { 4: { tags: ["CARE"] } }
  ),
  s(93, 13, "If you could choose, would you rather share information or sell a product?", ["SHR"], [
    "Sell, definitely",
    "Lean toward selling",
    "Either is fine",
    "Lean toward sharing",
    "Share, definitely",
  ]),
  s(94, 13, "Do you prefer working with people or with animals?", ["PPL"], [
    "Animals, definitely",
    "Mostly animals",
    "Both equally",
    "Mostly people",
    "People, definitely",
  ]),
  c(
    95,
    13,
    "Which of these areas genuinely interests you most?",
    [],
    [
      "Travel and experiences",
      "Health, wellness and fitness",
      "Homes, property and repairs",
      "Money, insurance and planning",
      "Learning and personal growth",
      "Food and hospitality",
    ],
    {
      0: { tags: ["TRAVEL"] },
      1: { tags: ["WELL"] },
      2: { tags: ["HOME"] },
      3: { tags: ["FIN"] },
      4: { tags: ["TEACH"] },
      5: { tags: ["FOOD"] },
    }
  ),
  c(
    96,
    13,
    "Which of these areas also interests you?",
    [],
    [
      "Faith and community",
      "Creative arts and media",
      "Technology and online tools",
      "Caring for seniors or families",
      "Pets and animals",
      "Business and leadership",
    ],
    {
      0: { tags: ["PURPOSE"] },
      1: { tags: ["CREATE"] },
      2: { tags: ["TECH"] },
      3: { tags: ["CARE"] },
      4: { tags: ["ANIMAL"] },
      5: { tags: ["LEAD"] },
    }
  ),

  x(97, 14, "How much extra income do you actually need to create each month?", ["INCOME"], [
    "Under $500",
    "$500 to $1,500",
    "$1,500 to $3,000",
    "$3,000 to $6,000",
    "More than $6,000",
  ]),
  x(98, 14, "Is the income you want just for your own needs, or would you want it to keep flowing as a legacy?", ["LEGACY"], [
    "Just for me, now",
    "Mostly for me",
    "Both",
    "Mostly a legacy",
    "Something that outlives me",
  ]),
  x(99, 14, "How soon do you need your next step to bring in income?", ["RUNWAY"], [
    "Within a month",
    "1 to 3 months",
    "3 to 6 months",
    "6 to 12 months",
    "I can build patiently",
  ]),
  c(
    100,
    14,
    "One year from now, what would make this worth it?",
    ["GOAL"],
    [
      "Extra income without stress",
      "Replacing my paycheck",
      "Doing work that matters",
      "Building something for my family",
      "Freedom with my time",
      "Helping others find their way",
    ]
  ),
];

export const QUESTION_BY_ID = new Map(QUESTIONS.map((question) => [question.id, question]));

if (QUESTIONS.length !== 100) {
  throw new Error("The assessment must contain 100 questions.");
}
