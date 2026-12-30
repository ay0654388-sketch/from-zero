/* Resources library — English data. One entry: title, a one-line description in our words, who it is for, level, resource language, cost, direct link. */
window.SITE_LIBRARY = window.SITE_LIBRARY || {};
window.SITE_LIBRARY.en = {
  code: "en",
  name: "English",
  dir: "ltr",
  locale: "en-GB",
  meta: {
    title: "Resources library: places you can actually study from",
    description: "A checked collection of free study resources: school curricula, university, languages, programming, maths and science, study skills, and free certificates. Every link verified."
  },
  ui: {
    brand: "From Zero",
    brandSub: "Resources library",
    guideLink: "The guide",
    libraryLink: "Library",
    skip: "Skip to content",
    langLabel: "Change language",
    kicker: "Free resources · checked · opens at the source",
    title: "Resources library",
    lead: "Places you can actually study from. Every entry is a direct link to the owner's site, with a line on what you'll find there, who it suits, what language it's in and whether it's free. We don't copy or republish anyone's material.",
    searchLabel: "Search the library",
    searchPlaceholder: "A site or a subject, e.g. maths",
    all: "All",
    count: "{n} resources",
    countOne: "1 resource",
    countOf: "{n} of {total} resources",
    clearFilter: "Clear filter",
    empty: "Nothing matches your search.",
    emptyHint: "Try a shorter word, or choose All.",
    openLabel: "Open the site",
    note: "All links checked in December 2026 and open in a new tab. The material belongs to its owners; we point to it, we don't host it.",
    forLabel: "For",
    levelLabel: "Level",
    langOfLabel: "Resource language",
    freeLabel: "Cost",
    external: "Opens on another site"
  },
  categories: [
    { id: "school", name: "School curricula" },
    { id: "university", name: "University and research" },
    { id: "languages", name: "Languages" },
    { id: "code", name: "Programming and digital skills" },
    { id: "science", name: "Maths and science" },
    { id: "study", name: "Study and organisation" },
    { id: "certificates", name: "Free certificates" }
  ],
  entries: [
    { cat: "school", title: "Madrasa", url: "https://madrasa.org/", desc: "Video lessons and exercises mapped to the Egyptian Ministry of Education curriculum, primary through secondary.", audience: "School students and parents", level: "All levels", lang: "Arabic", free: "Free" },
    { cat: "school", title: "Nagwa", url: "https://www.nagwa.com/", desc: "A lesson-by-lesson explanation of the Egyptian curriculum, with videos, interactive questions and progress reports.", audience: "School students", level: "All levels", lang: "Arabic and English", free: "Free with paid extras" },
    { cat: "school", title: "Khan Academy in Arabic", url: "https://ar.khanacademy.org/", desc: "Maths and science taught in small steps with unlimited practice, translated into Arabic and completely free.", audience: "School students and beginners", level: "Beginner", lang: "Arabic", free: "Free" },
    { cat: "school", title: "BBC Bitesize", url: "https://www.bbc.co.uk/bitesize", desc: "UK school revision organised by stage and subject, useful if you study sciences in English.", audience: "School students", level: "All levels", lang: "English", free: "Free" },
    { cat: "school", title: "CK-12", url: "https://www.ck12.org/student/", desc: "Open school textbooks and interactive practice in maths and science, a free alternative to bought books.", audience: "School students and teachers", level: "All levels", lang: "English", free: "Free" },

    { cat: "university", title: "MIT OpenCourseWare", url: "https://ocw.mit.edu/", desc: "Full MIT course materials: lectures, assignments and past exams, with no registration.", audience: "University students", level: "Advanced", lang: "English", free: "Free" },
    { cat: "university", title: "OpenStax", url: "https://openstax.org/", desc: "Open university textbooks in physics, chemistry, economics, statistics and more, licensed for download.", audience: "University students", level: "Intermediate", lang: "English", free: "Free" },
    { cat: "university", title: "Coursera", url: "https://www.coursera.org/", desc: "Courses from universities and companies that you can audit for free; the official certificate is paid.", audience: "University students and lifelong learners", level: "All levels", lang: "Multiple languages", free: "Free to audit, paid certificate" },
    { cat: "university", title: "edX", url: "https://www.edx.org/", desc: "University courses with a free audit track, and paid paths for the certificate and grading.", audience: "University students", level: "All levels", lang: "English", free: "Free to audit, paid certificate" },
    { cat: "university", title: "OpenLearn", url: "https://www.open.edu/openlearn/", desc: "Free courses from the Open University, with a free statement of participation when you finish.", audience: "Any learner", level: "All levels", lang: "English", free: "Free" },
    { cat: "university", title: "Stanford Encyclopedia of Philosophy", url: "https://plato.stanford.edu/", desc: "A peer-reviewed reference that explains each concept and school with sources, better than any circulated summary.", audience: "Philosophy and humanities students", level: "Advanced", lang: "English", free: "Free" },
    { cat: "university", title: "arXiv", url: "https://arxiv.org/", desc: "Preprint papers in physics, maths and computer science, free and fully open.", audience: "Researchers and postgraduates", level: "Advanced", lang: "English", free: "Free" },
    { cat: "university", title: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", desc: "The medicine and life-sciences paper database; many articles have a free full-text version.", audience: "Medicine and science students", level: "Advanced", lang: "English", free: "Free" },

    { cat: "languages", title: "Duolingo", url: "https://www.duolingo.com/", desc: "Short daily language lessons with an Arabic interface; good for starting and for building the habit.", audience: "Language beginners", level: "Beginner", lang: "Multiple languages", free: "Free with ads" },
    { cat: "languages", title: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish", desc: "Short audio and video English lessons by level, with a strong focus on listening and pronunciation.", audience: "English learners", level: "All levels", lang: "English", free: "Free" },
    { cat: "languages", title: "British Council LearnEnglish", url: "https://learnenglish.britishcouncil.org/", desc: "Lessons and exercises organised by clear levels, with reading, writing and grammar practice.", audience: "English learners", level: "All levels", lang: "English", free: "Free" },
    { cat: "languages", title: "DW Learn German", url: "https://learngerman.dw.com/en/overview", desc: "A complete German course from A1 to B2 with videos and exercises, from Germany's international broadcaster.", audience: "German learners", level: "Beginner", lang: "English and German", free: "Free" },
    { cat: "languages", title: "Memrise", url: "https://www.memrise.com/", desc: "Cards and clips from native speakers, good for vocabulary once you have started.", audience: "Language learners", level: "All levels", lang: "Multiple languages", free: "Free with paid extras" },

    { cat: "code", title: "freeCodeCamp", url: "https://www.freecodecamp.org/", desc: "A full programming curriculum from zero, with free certifications and projects you build yourself.", audience: "Programming beginners", level: "Beginner", lang: "English", free: "Free" },
    { cat: "code", title: "The Odin Project", url: "https://www.theodinproject.com/", desc: "A full web development path built on real projects and reading documentation, not on watching videos.", audience: "Aspiring web developers", level: "Intermediate", lang: "English", free: "Free" },
    { cat: "code", title: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/", desc: "The reference for web technologies: HTML, CSS and JavaScript, with examples that run.", audience: "Web developers", level: "All levels", lang: "Multiple languages", free: "Free" },
    { cat: "code", title: "The Python Tutorial", url: "https://docs.python.org/3/tutorial/", desc: "The official Python tutorial from the language's own site, clearer than many paid courses.", audience: "Python beginners", level: "Beginner", lang: "English", free: "Free" },
    { cat: "code", title: "CS50x", url: "https://cs50.harvard.edu/x/", desc: "Harvard's introduction to computer science: lectures, problem sets and automatic grading, free.", audience: "University students and beginners", level: "Beginner", lang: "English", free: "Free" },
    { cat: "code", title: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/training/", desc: "Free training paths in Azure, data and AI, with hands-on exercises.", audience: "People starting in tech", level: "All levels", lang: "Multiple languages", free: "Free" },
    { cat: "code", title: "roadmap.sh", url: "https://roadmap.sh/", desc: "Drawn roadmaps for each technical field, telling you the order to learn things instead of guessing.", audience: "Programming beginners", level: "Beginner", lang: "English", free: "Free" },
    { cat: "code", title: "Codewars", url: "https://www.codewars.com/", desc: "Short programming challenges by rank, good for daily practice once you know the basics.", audience: "Practising programmers", level: "Intermediate", lang: "English", free: "Free" },

    { cat: "science", title: "Paul's Online Math Notes", url: "https://tutorial.math.lamar.edu/", desc: "Dense written notes on algebra, calculus and differential equations, with worked examples and exercises.", audience: "University students", level: "Intermediate", lang: "English", free: "Free" },
    { cat: "science", title: "3Blue1Brown", url: "https://www.3blue1brown.com/", desc: "Videos that show calculus, linear algebra and statistics visually, so you see the idea instead of memorising it.", audience: "Maths and science students", level: "Intermediate", lang: "English", free: "Free" },
    { cat: "science", title: "PhET Simulations", url: "https://phet.colorado.edu/", desc: "Interactive simulations for physics, chemistry and maths, where you test the idea instead of reading the result.", audience: "School and university students", level: "All levels", lang: "Multiple languages", free: "Free" },
    { cat: "science", title: "Desmos", url: "https://www.desmos.com/calculator", desc: "A graphing calculator in the browser that shows the shape of a function before you solve it.", audience: "Maths students", level: "All levels", lang: "Multiple languages", free: "Free" },
    { cat: "science", title: "GeoGebra", url: "https://www.geogebra.org/", desc: "Interactive geometry, algebra and graphing, with a library of ready activities for students and teachers.", audience: "Maths students and teachers", level: "All levels", lang: "Multiple languages", free: "Free" },
    { cat: "science", title: "Chemistry LibreTexts", url: "https://chem.libretexts.org/", desc: "Open chemistry textbooks from the University of California, from general to organic chemistry.", audience: "Chemistry students", level: "Intermediate", lang: "English", free: "Free" },
    { cat: "science", title: "Physics LibreTexts", url: "https://phys.libretexts.org/", desc: "An open physics reference covering mechanics, electricity and electromagnetism, with solved problems.", audience: "Physics students", level: "Advanced", lang: "English", free: "Free" },
    { cat: "science", title: "Wolfram MathWorld", url: "https://mathworld.wolfram.com/", desc: "An encyclopaedic dictionary of mathematical terms, for when a definition stops you cold.", audience: "Maths students", level: "Advanced", lang: "English", free: "Free" },

    { cat: "study", title: "The Learning Scientists", url: "https://www.learningscientists.org/", desc: "Summaries and printable posters of six research-backed study strategies.", audience: "Any learner", level: "All levels", lang: "English", free: "Free" },
    { cat: "study", title: "Learning How to Learn", url: "https://www.coursera.org/learn/learning-how-to-learn", desc: "The well-known course on how memory, focus and procrastination actually work; free to audit.", audience: "Any learner", level: "Beginner", lang: "Multiple languages", free: "Free to audit, paid certificate" },
    { cat: "study", title: "Anki", url: "https://apps.ankiweb.net/", desc: "A free flashcard program that schedules reviews at growing intervals, on desktop and phone.", audience: "Any learner", level: "All levels", lang: "Multiple languages", free: "Free" },
    { cat: "study", title: "Purdue OWL", url: "https://owl.purdue.edu/", desc: "A guide to academic writing and referencing (APA, MLA) that stops you losing marks on format.", audience: "University students", level: "Intermediate", lang: "English", free: "Free" },
    { cat: "study", title: "Zotero", url: "https://www.zotero.org/", desc: "A free reference manager that collects sources and builds your bibliography, saving hours of research.", audience: "University students and researchers", level: "Intermediate", lang: "Multiple languages", free: "Free" },
    { cat: "study", title: "Cornell Learning Strategies Center", url: "https://lsc.cornell.edu/how-to-study/", desc: "Short, practical guides on studying, active reading and time management, from a university teaching centre.", audience: "University students", level: "All levels", lang: "English", free: "Free" },

    { cat: "certificates", title: "IBM SkillsBuild", url: "https://skillsbuild.org/", desc: "Free courses in data, cybersecurity and professional skills, with digital badges on completion.", audience: "Any learner", level: "Beginner", lang: "Multiple languages", free: "Free" },
    { cat: "certificates", title: "Alison", url: "https://alison.com/", desc: "Hundreds of free courses in health, technology and management; printing the certificate costs a small fee.", audience: "Any learner", level: "All levels", lang: "English", free: "Free, paid certificate" },
    { cat: "certificates", title: "OpenWHO", url: "https://www.openwho.org/", desc: "World Health Organization courses in public health and outbreaks, free with a certificate of completion.", audience: "Medicine and public health students", level: "Intermediate", lang: "Multiple languages", free: "Free" },
    { cat: "certificates", title: "HP LIFE", url: "https://www.life-global.org/", desc: "Short courses in entrepreneurship, marketing and finance, with a free certificate after each one.", audience: "Any learner", level: "Beginner", lang: "Multiple languages", free: "Free" },
    { cat: "certificates", title: "Cisco Networking Academy", url: "https://www.netacad.com/", desc: "Networking, cybersecurity and Python fundamentals, free to enrol, with certificates employers recognise.", audience: "Technology students", level: "Beginner", lang: "Multiple languages", free: "Free" },
    { cat: "certificates", title: "Grow with Google", url: "https://grow.google/certificates/", desc: "Professional certificates in digital marketing, data analytics and IT support, with a clear learning path.", audience: "Job seekers", level: "Beginner", lang: "English", free: "Free, paid certificate" }
  ],
  footer: {
    brand: "From Zero",
    tagline: "A library of free resources, chosen and checked.",
    lines: ["All material belongs to its owners; links open their sites directly.", "Links checked in December 2026."]
  }
};
