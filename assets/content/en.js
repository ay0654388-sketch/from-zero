/* English content. Same structure as ar.js; only the copy changes. */
window.SITE_CONTENT = window.SITE_CONTENT || {};
window.SITE_CONTENT.en = {
  code: "en",
  name: "English",
  dir: "ltr",
  locale: "en-GB",

  brand: "From Zero",
  brandSub: "A practical study guide",
  brandMark: "0",
  meta: {
    title: "From Zero: how to start studying a subject you know nothing about",
    description: "A practical guide for anyone starting a subject from scratch: where to begin, how to find out what's required, how to build a plan, which methods work, and how to reach the last week."
  },

  ui: {
    skip: "Skip to content",
    libraryLink: "Library",
    moreLabel: "The rest of the detail",
    langLabel: "Change language",
    tocTitle: "In this guide",
    units: {
      chapters: { one: "Chapter", many: "Chapters", short: "chapter", per: "chapters", rangeFrom: "", rangeTo: "to" },
      pages: { one: "Page", many: "Pages", short: "page", per: "pages", rangeFrom: "", rangeTo: "to" },
      lectures: { one: "Lecture", many: "Lectures", short: "lecture", per: "lectures", rangeFrom: "", rangeTo: "to" },
      topics: { one: "Topic", many: "Topics", short: "topic", per: "topics", rangeFrom: "", rangeTo: "to" }
    },
    tool: {
      heading: "Build your plan in a minute",
      intro: "Enter your exam date, the time you can realistically give each day, and how much material you have. You get a day-by-day plan with a weekly rest day and revision built in.",
      examLabel: "Exam or deadline date",
      examHint: "Your last study day is the day before it.",
      examWhen: "Your date: {date}",
      hoursLabel: "How many hours can you study per day?",
      hoursHint: "Realistic, not aspirational. Half an hour counts.",
      unitsLabel: "How much material is there?",
      unitsHint: "The total: how many chapters, pages or lectures you have to get through.",
      unitLabel: "Unit",
      unitHint: "Pick the one you count in.",
      restLabel: "Weekly rest day",
      restHint: "At least one. Choose none only if time is very tight.",
      restOptions: { fri: "Friday", sat: "Saturday", sun: "Sunday", none: "No rest day" },
      unitOptions: { chapters: "Chapters or units", pages: "Pages", lectures: "Lectures", topics: "Topics" },
      submit: "Build the plan",
      reset: "Reset",
      privacy: "Everything is calculated in your browser. Nothing is sent anywhere.",
      emptyTitle: "Your plan will appear here",
      emptyBody: "Fill in the fields, then press Build the plan.",
      errorTitle: "No plan yet",
      errDate: "Pick your exam date first.",
      errPast: "The exam date has to be after today. Choose a future date.",
      statDays: "Days until the exam",
      statStudy: "Study days",
      statRev: "Revision days",
      statRest: "Rest days",
      statPerDay: "Per study day",
      statHours: "Daily time",
      hourUnit: "hrs",
      planRange: "{from} to {to}. Starts today.",
      weekLabel: "Week {n}",
      chipLearn: "New material {m} min",
      chipRecall: "Recall {m} min",
      revBlockTitle: "Revision and the exam",
      restTitle: "Rest",
      restMeta: "No studying today. Sleep, walk, come back tomorrow.",
      learnMeta: "{h} hrs: {lm} min of new material, {rm} min of recall and questions.",
      reviewOf: "Review:",
      reviewAll: "Full review",
      reviewMeta: "{h} hrs of review: {m} min of active recall and questions, the rest correcting.",
      spareTitle: "Review and consolidate",
      spareMeta: "No new material today: {h} hrs of questions and review.",
      badgeRev: "Review",
      badgeMock: "Mock exam",
      mockTitle: "Full mock exam",
      mockMeta: "{h} hrs under real timing, then mark it and log your mistakes.",
      badgeLight: "Light",
      lightTitle: "Light review and pack your bag",
      lightMeta: "45 minutes: your mistakes list and your materials. Then sleep early.",
      warnHeavy: "The material is bigger than the time: {n} {unit} a day, when {max} a day is already a lot. Cut the scope, add hours, or start earlier.",
      warnShort: "You have {n} days. Don't try to cover everything: start with past papers and the heaviest-weighted units.",
      warnNoRest: "With no rest day, the plan collapses in week two. Pick at least one.",
      warnHours: "More than 6 hours of studying a day is rarely effective. Long hours without breaks cost focus.",
      warnSpare: "You have more days than material: {n} days become review and questions, which is the best use of them.",
      warnLong: "This is a long plan. Review it weekly and adjust the distribution instead of rewriting it."
    },
    share: {
      button: "Make an image of this plan",
      hint: "A 1080 × 1350 image of this plan, ready for a story or a post.",
      busy: "Making the image",
      ready: "Image ready",
      saved: "Image saved. Share it anywhere.",
      fallback: "Sharing is not available here, so the image downloads instead.",
      error: "The image could not be made. Try again.",
      title: "My study plan",
      text: "A study plan built with From Zero",
      file: "from-zero-plan",
      image: {
        kicker: "A study plan",
        exam: "Exam: {date}",
        cta: "Build yours at",
        legendLearn: "New material",
        legendRev: "Revision",
        legendMock: "Mock exam",
        legendRest: "Rest"
      }
    }
  },

  hero: {
    kicker: "A practical guide · any age · any subject",
    title: "You don't need to be good at it. You need to know where to start.",
    lead: "You don't need to be gifted at the subject, and you don't need to love it on day one. You need to know where to start, what to do in each session, and how to tell you are actually moving. This guide takes you from \"I know nothing\" to a plan you can run today.",
    primary: "Build your plan",
    secondary: "Start at step one",
    chips: ["No sign-up", "Works on your phone", "Runs in your browser"]
  },
  tocTitle: "In this guide",

  sections: [
    {
      id: "start",
      nav: "Where to start",
      title: "Where to start when you know nothing",
      kicker: "The first 90 minutes, and the first week.",
      html: `
<p class="lead">What stops most people at the beginning isn't the difficulty of the subject. It's the sentence they say to themselves: "I'm too far behind, and I don't know where to start." The way out isn't a burst of effort. It's a small piece of order that tells you exactly where you stand.</p>

<h3>Mistake one: starting at page one</h3>
<p>Opening the book at page one and reading for two hours feels like work, but it gives you no map. A week later you have read chapter one, stopped, and discovered that the exam covers the whole subject and you still don't know its shape.</p>

<ol class="steps">
<li><h3>Take a tour of the whole subject (20 minutes)</h3><p>Read the contents page, the big headings, the first and last paragraph of each chapter, and anything in bold. The goal is to learn what the subject is about, not to understand it yet. Write the unit names on one sheet of paper and mark every unit you know nothing about.</p></li>
<li><h3>Try questions before you study (30 minutes)</h3><p>Take ten questions from a past paper or the end of the book and answer them with no sources. You will fail most of them, and that is the point: the questions tell you the level expected, how answers are phrased, and exactly where your gaps are. Failing here is far cheaper than failing in the exam.</p></li>
<li><h3>Write a "what I don't know" list</h3><p>From that attempt, write down ten to fifteen questions or terms you couldn't answer. This list beats any ready-made summary, because it is in your words and describes your gaps. It is the first thing you will study.</p></li>
<li><h3>Pick one main source</h3><p>The course book, the lecture notes, or the official teacher's summary. One source is the backbone. Anything else is for explaining a sticking point, not for parallel reading. Students who open five sources in week one finish none of them.</p></li>
<li><h3>Start today with 45 minutes</h3><p>Take the first item on your "what I don't know" list, open the source at the relevant part, and study it the way the methods section describes. Don't wait for a perfect plan. Plans get built by doing, not before it.</p></li>
<li><h3>Make one folder per subject</h3><p>One notebook or one document with four things in it: the requirements list, the mistakes log, open questions, and review dates. When you need something, you won't be searching five places.</p></li>
</ol>

<div class="note"><p><strong>The starting rule:</strong> begin with the question that measures your understanding, not with the page the subject happens to open on. Your first hour should end with a sheet of paper showing what you know and what you don't.</p></div>

<h3>If you have very little time</h3>
<p>If the exam is a week away, don't try to "study the subject". Go straight to past papers, answer one question of each type, learn from it, and repeat. That is not a substitute for understanding, but it is the best available use of a single week.</p>`
    },
    {
      id: "know",
      nav: "What's required",
      title: "Work out exactly what you're being asked for",
      kicker: "The syllabus, the exam, and the weighting.",
      html: `
<p class="lead">Most wasted study time doesn't go on understanding. It goes on material that will never be examined, while things that appear every year get skipped.</p>
<p>Before you open the book, collect three facts: what is taught, what the exam looks like, and how much each part is worth.</p>

<h3>1. The course description and syllabus</h3>
<p>Find the official course outline: the list of units, the number of lectures, anything cut this year, and the mark breakdown. If there is no written outline, ask a specific question: "Which units are examinable, and is anything excluded?" A specific question gets an answer. "What should I study?" gets nothing.</p>

<h3>2. Past papers, then analyse them</h3>
<p>Three old papers are worth more than three summaries. Don't just sit them. Take them apart:</p>
<ul>
<li><strong>Question types:</strong> multiple choice, problems, essays, definitions. Each type needs different practice.</li>
<li><strong>Weighting:</strong> how many marks does each type carry? Study in proportion to marks, not to page count.</li>
<li><strong>Repetition:</strong> which topics show up every year? Those come first.</li>
<li><strong>Timing:</strong> how many minutes per question? If it's two hours for 30 questions, speed is part of the preparation.</li>
</ul>

<div class="table-wrap">
<table>
<caption>An example exam map (a made-up subject, 100 marks)</caption>
<thead><tr><th>Question type</th><th>Count</th><th>Marks</th><th>What it tests</th></tr></thead>
<tbody>
<tr><td>Multiple choice</td><td>20</td><td>20</td><td>Fast recognition of concepts</td></tr>
<tr><td>Problems and application</td><td>3</td><td>30</td><td>Working steps and use</td></tr>
<tr><td>Essay question</td><td>2</td><td>30</td><td>Structure and connections</td></tr>
<tr><td>Short definitions</td><td>5</td><td>20</td><td>Precise recall</td></tr>
</tbody>
</table>
</div>
<p>Once that table exists, you know that 60 marks need practice at writing and solving, not at reading. That single fact changes how you study.</p>

<h3>3. Ask people who've done it, with specific questions</h3>
<p>A student who passed, the class group chat, the department forum. Useful questions: does anything come from the last chapter? Are marks given for working or only for the answer? Is there a question bank? Is the exam cumulative? Avoid general questions, because they produce general answers.</p>

<h3>4. Write your requirements list on one page</h3>
<p>This sheet is your reference for the whole term. Four columns:</p>
<div class="table-wrap">
<table>
<thead><tr><th>Topic</th><th>Expected weight</th><th>Confidence (1 to 5)</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Unit 1: Core concepts</td><td>15</td><td>4</td><td>Lecture 1, book pp. 3 to 20</td></tr>
<tr><td>Unit 2: Theories</td><td>25</td><td>2</td><td>Lectures 2 and 3</td></tr>
<tr><td>Unit 3: Applications</td><td>40</td><td>1</td><td>Book pp. 40 to 90, 2024 paper</td></tr>
<tr><td>Unit 4: Cases and exceptions</td><td>20</td><td>3</td><td>Teacher's summary</td></tr>
</tbody>
</table>
</div>
<p>Update the confidence column as you go. In the last week you won't need to read everything, you'll need to know where the 1s and 2s are.</p>

<div class="note note--warm"><p><strong>Watch out for this:</strong> shared summaries are often for an older version of the course. If you can't confirm that a summary matches the current syllabus, use it for questions only and go back to the official source for content.</p></div>`
    },
    {
      id: "plan",
      nav: "Study plan",
      title: "Build a plan you'll actually follow",
      kicker: "Count your real hours, spread the material, then use the builder.",
      tool: true,
      html: `
<p class="lead">A good plan isn't a perfect timetable. It's one that still works in week three, when you're tired. Start from the time you have, not the time you wish you had.</p>

<h3>Count your real hours first</h3>
<p>Take a sheet of paper and write the week as it is: work, travel, school or university, sleep, commitments. What's left is your study time. Most people plan for four hours a day, do one, then feel like a failure. If your real time is one hour, plan for one hour, and you'll succeed every day.</p>

<h3>Work backwards from the exam</h3>
<p>Start at the date and count back. Keep the last 15 to 20 percent of the days for revision and mock exams. Revision is not a luxury at the end; it is what makes the earlier work stick.</p>

<h3>Spread the material, not the hours</h3>
<p>"I'll study for three hours" is a weak goal. "I'll finish unit 2, pages 40 to 62, today" is one you can measure. Every day in the plan should carry a visible result, or the hours will pass without you knowing what you did.</p>

<h3>Keep at least one rest day</h3>
<p>Rest isn't procrastination. Memory needs time to consolidate, and a plan with no rest day collapses in week two. One day a week, and a lighter day before the exam.</p>

<h3>The 60/40 rule</h3>
<p>Sixty percent of your time on new material, forty percent on recall, questions and revision. Most people give new material 95 percent and then wonder why they forget.</p>

<h3>Review the plan weekly, not daily</h3>
<p>If you fall behind one day, don't rewrite the plan. At the end of each week, look at what you finished and what slipped, then adjust the next week's distribution. The plan is a tool, not a test of your character.</p>`
    },
    {
      id: "methods",
      nav: "What works",
      title: "Study methods: what works and what wastes your time",
      kicker: "The whole difference is one question: are you trying to remember?",
      html: `
<p class="lead">Not every way of studying is equal. Some make you feel like you're learning; others make you learn. The difference is usually whether the information is sitting in front of your eyes, or your memory is being made to produce it.</p>

<h3>Active recall: the core method</h3>
<p>Recall means trying to pull the information out of your head before you look at it. Read a short passage, close the source, write what you understood in your own words, then open it and check. What you got wrong is what you study next.</p>
<ul>
<li><strong>Flashcards:</strong> question on the front, answer on the back, reviewed without peeking.</li>
<li><strong>Questions from headings:</strong> turn each heading into a question before you read the chapter.</li>
<li><strong>Blank page:</strong> after a lecture, write everything you remember on one sheet.</li>
<li><strong>Explain it out loud:</strong> to someone who doesn't know the subject, or to yourself.</li>
</ul>
<p>Why it works: every attempt to retrieve strengthens the path back to the memory. Failing and then correcting sticks better than reading the same idea while it sits neatly in front of you.</p>

<h3>Spaced repetition: review before you forget</h3>
<p>Forgetting isn't a character flaw, it's normal. Spaced repetition means revisiting material at growing intervals instead of in one long session. A simple schedule works for any subject:</p>
<div class="table-wrap">
<table>
<thead><tr><th>Review</th><th>When</th><th>What to review</th></tr></thead>
<tbody>
<tr><td>First</td><td>Same day, before bed</td><td>What you wrote from memory</td></tr>
<tr><td>Second</td><td>One day later</td><td>The cards you got wrong</td></tr>
<tr><td>Third</td><td>Three days later</td><td>Summary from memory, then questions</td></tr>
<tr><td>Fourth</td><td>One week later</td><td>A short test on the unit</td></tr>
<tr><td>Fifth</td><td>Two weeks later</td><td>Connections between units</td></tr>
</tbody>
</table>
</div>
<p>You don't need complicated software. A notebook with review dates works, and if you like apps, Anki is built on the same idea.</p>

<h3>Past papers and practice questions</h3>
<p>This is the closest thing to what you'll actually be asked to do. Answer without the book, then mark it, and log every mistake with its cause: didn't understand the idea, forgot it, or read the question too fast. Different causes need different fixes. Someone who loses marks to rushed reading doesn't need to re-study; they need practice at reading questions.</p>

<h3>Interleaving: mix the topics</h3>
<p>Instead of twenty problems of one type, mix three types in one session. It feels harder and slower, which is the point: you are practising telling the types apart, which is exactly what the exam asks.</p>

<h3>Explaining out loud</h3>
<p>Explain the idea with no jargon, as if to someone outside the field. The first place you stumble is your real gap. Go back to it, then explain it again.</p>

<div class="compare">
<div class="compare-item"><h3>Active recall</h3><dl><dt>How</dt><dd>Close the source, write or say what you remember, then check.</dd><dt>Why</dt><dd>Forces your memory to work and exposes gaps immediately.</dd></dl></div>
<div class="compare-item"><h3>Spaced repetition</h3><dl><dt>How</dt><dd>Review after a day, three days, a week, two weeks.</dd><dt>Why</dt><dd>Stops forgetting before it starts, and saves time later.</dd></dl></div>
<div class="compare-item"><h3>Questions and papers</h3><dl><dt>How</dt><dd>Answer under time, mark it, write down why each mistake happened.</dd><dt>Why</dt><dd>The closest practice to the real assessment.</dd></dl></div>
</div>

<h3>Why re-reading and highlighting fail</h3>
<p>Not because they are completely useless, but because they don't test your memory. Three reasons:</p>
<ul>
<li><strong>The familiarity illusion:</strong> the second time you see a sentence it feels known, so you assume you know it. Familiar is not the same as retrievable. The exam will show you the difference.</li>
<li><strong>You are passive:</strong> your eyes move, the page doesn't. No decisions, no retrieval, no correction.</li>
<li><strong>Highlighting without a return trip:</strong> highlighting is a plan to review later. If the review never happens, you have coloured in a book.</li>
</ul>
<div class="note"><p><strong>Quick test:</strong> if twenty minutes have passed and you haven't tried to remember anything from memory, you're reading, not studying. Close the source and write down what you understood.</p></div>

<h3>Things that feel productive and do nothing</h3>
<ul>
<li>Rewriting summaries word for word, especially neatly.</li>
<li>Copying lectures into a fresh notebook.</li>
<li>Watching video after video with no pause and no questions.</li>
<li>Searching for the "best summary" or the "best method" instead of studying.</li>
<li>Organising files, tools and notes for hours.</li>
</ul>
<p>All of these give you a sense of progress because they are comfortable. Real studying is less comfortable, which is reason enough to tell them apart.</p>`
    },
    {
      id: "session",
      nav: "A session",
      title: "How to run a study session",
      kicker: "Ninety minutes, from the first minute to the last.",
      html: `
<p class="lead">A good session isn't a long one. It's one with a clear beginning and end, which leaves behind something you can see when you stand up.</p>

<h3>Before you start (5 minutes)</h3>
<ul>
<li>Write one sentence on paper: "By the end of this session I will be able to ...".</li>
<li>Put your phone in another room, or in a drawer. Not silent. Away.</li>
<li>Get water and everything you need, so you're not getting up every ten minutes.</li>
</ul>

<h3>The shape of a session</h3>
<div class="table-wrap">
<table>
<thead><tr><th>Time</th><th>What you do</th></tr></thead>
<tbody>
<tr><td>5 min</td><td>Quick recall of the last session, no sources</td></tr>
<tr><td>25 min</td><td>Active learning: short passage, close the source, write, check</td></tr>
<tr><td>5 min</td><td>Break away from the phone: stand, walk, water</td></tr>
<tr><td>25 min</td><td>Questions or problems on the same material</td></tr>
<tr><td>5 min</td><td>Short break</td></tr>
<tr><td>10 min</td><td>Write what you learned from memory, plus three questions for next time</td></tr>
</tbody>
</table>
</div>

<h3>How to fill the 25 minutes</h3>
<p>Read one paragraph or one small example, then close the source and write the idea in your own words, then open it and check. Repeat. This is slower than continuous reading and much faster at actually learning. If you're solving problems, solve one and mark it before starting the next.</p>

<h3>The end matters more than the start</h3>
<p>The last ten minutes do the work. Write what you learned from memory, then write three questions you can't answer yet. The next session starts with those, so you don't lose the first fifteen minutes working out where you stopped.</p>

<div class="note"><p><strong>Sign of a good session:</strong> you can explain the idea without the source, you answered questions, and you have a list of new questions. <strong>Sign of a bad one:</strong> highlighted pages and a feeling of achievement with nothing tested.</p></div>`
    },
    {
      id: "motivation",
      nav: "Motivation",
      title: "How to keep going when motivation dies",
      kicker: "Consistency first. The mood follows.",
      html: `
<p class="lead">Motivation isn't something you wait for before starting. Most days it is the result of having started, not the cause. People who understand that sentence keep going. People who wait to feel enthusiastic start again every Monday.</p>

<h3>The two-minute rule</h3>
<p>Don't say "I'll study for two hours". Say "I'll open the file and read two lines". Most of the time you'll continue, because the hardest part is the transition from nothing to something. And if you don't, you're still ahead of zero.</p>

<h3>A minimum you don't break</h3>
<p>Pick a realistic floor: fifteen minutes, one page, or ten cards. On bad days, do only the minimum. It keeps the streak alive and stops one lost day from becoming a lost week.</p>

<h3>Don't try to make up for lost days</h3>
<p>If you missed three days, don't attempt twelve hours on Saturday. You'll fail and feel worse. Start today at your normal amount, then redistribute the remaining days in the plan.</p>

<h3>The 24-hour rule</h3>
<p>Never allow two days in a row with no studying. One day is a bad day. Two is the start of a pattern. The rule is simple because you have to remember it in the exact moment you need it.</p>

<h3>Change the method, not the subject</h3>
<p>Boredom is not evidence that you chose the wrong degree. It usually means you've been studying the same way for three weeks. Switch: from reading to cards, from cards to questions, from questions to explaining out loud. Same subject, different route.</p>

<h3>Track something simple</h3>
<p>Put a mark on a calendar for every day you study. No app needed. The point is to see a chain and to dislike breaking it. Tracking output, like questions answered, beats tracking hours.</p>

<h3>Attach it to a reason</h3>
<p>Write your reason at the top of the plan in one plain sentence: "I want this course", "I want this subject finished and off my back", "I don't want to pay for it twice". On the day you consider quitting, read it.</p>

<h3>Borrow a person</h3>
<p>A study appointment with a friend, or one message each evening: "today I did X". Being accountable to someone else works better than being accountable to yourself, especially in the middle weeks.</p>

<div class="note"><p><strong>A plan that fails for a day is a good plan.</strong> A fragile plan is one that collapses at the first bad day, not one that slips a day and continues.</p></div>`
    },
    {
      id: "lastweek",
      nav: "Last week",
      title: "The last week",
      kicker: "Learn nothing new. Organise what you know.",
      html: `
<p class="lead">In the last week the goal changes. It is no longer "understand everything". It is "get out what I know, in time, without silly errors". That is a different goal and it needs different work.</p>

<h3>The five rules</h3>
<ul>
<li><strong>Don't start a new topic</strong> unless you are certain it's examined, it carries weight, and you have time to do it properly.</li>
<li><strong>Sit a full timed paper</strong> once or twice. Timing is part of the exam.</li>
<li><strong>Your mistakes log is the study material now.</strong> Don't re-read everything; review what you got wrong.</li>
<li><strong>Sleep.</strong> Staying up the night before costs you more than it buys, especially on questions that need concentration.</li>
<li><strong>Don't compare yourself to anyone.</strong> The person who says they've finished everything is usually exaggerating, or studying differently.</li>
</ul>

<div class="table-wrap">
<table>
<caption>A seven-day plan</caption>
<thead><tr><th>Day</th><th>Focus</th><th>Time</th></tr></thead>
<tbody>
<tr><td>7 days out</td><td>The heaviest unit plus flashcards</td><td>2 to 3 hours</td></tr>
<tr><td>6 days out</td><td>Full timed mock paper</td><td>3 hours</td></tr>
<tr><td>5 days out</td><td>Mark the mock, update the mistakes log</td><td>2 hours</td></tr>
<tr><td>4 days out</td><td>The highest-weighted units</td><td>2 to 3 hours</td></tr>
<tr><td>3 days out</td><td>Flashcards and problems</td><td>2 hours</td></tr>
<tr><td>2 days out</td><td>Light review and the mistakes list</td><td>1 to 2 hours</td></tr>
<tr><td>1 day out</td><td>One summary, pack your things, sleep early</td><td>45 minutes</td></tr>
</tbody>
</table>
</div>

<h3>The night before</h3>
<p>Prepare what you need: ID, pens, a watch, the location and the route. Review one sheet only: your recurring mistakes. Then stop. Long revision the night before raises anxiety and doesn't raise your mark.</p>

<h3>In the exam</h3>
<ul>
<li>Read the whole paper first. Two minutes.</li>
<li>Start with the easiest questions to build rhythm, then move to the heavy ones.</li>
<li>Divide the time before you begin, and keep ten minutes for checking.</li>
<li>If you're stuck, write what you know and move on. Coming back is cheaper than losing time.</li>
<li>Don't hand in before you've checked numbers, units, and any question you skipped.</li>
</ul>`
    },
    {
      id: "recap",
      nav: "Recap",
      title: "The whole guide in ten lines",
      kicker: "If you forget everything else, keep these.",
      html: `
<ol>
<li>Tour the whole subject before you read any chapter closely.</li>
<li>Try questions before you study, to find what's required and where the gaps are.</li>
<li>Collect past papers and analyse them: types, weighting, repetition, timing.</li>
<li>Write your requirements list on one page and update it weekly.</li>
<li>Plan with your real hours, not your ideal ones.</li>
<li>Keep a rest day, and the last 20 percent of the days for revision.</li>
<li>Studying is attempting recall then correcting, not reading and highlighting.</li>
<li>Review at growing intervals: one day, three days, a week, two weeks.</li>
<li>In the last week, review your mistakes and sleep. Start nothing new.</li>
<li>Consistency comes before motivation. Fifteen minutes daily beats five hours once a week.</li>
</ol>
<p class="small">This page works without an account, and offline once loaded. For a plan built around your actual date, use the builder in the study plan section.</p>`
    },
  ],

  footer: {
    brand: "From Zero",
    tagline: "A practical guide to starting any subject from scratch, at any age.",
    lines: [
      "First version, December 2026.",
      "No accounts, no tracking, no ads. Everything runs in your browser."
    ],
    note: "All copy lives in one file per language; adding a language doesn't need the site rebuilt."
  }
};
