/* مكتبة المصادر — بيانات اللغة العربية. كل مدخل: عنوان، وصف بكلماتنا، لمن، المستوى، لغة المصدر، التكلفة، ورابط مباشر للمصدر. */
window.SITE_LIBRARY = window.SITE_LIBRARY || {};
window.SITE_LIBRARY.ar = {
  code: "ar",
  name: "العربية",
  dir: "rtl",
  locale: "ar-EG-u-nu-latn",
  meta: {
    title: "مكتبة المصادر: أماكن تذاكر منها فعلاً",
    description: "مكتبة مختارة من المصادر المجانية للمذاكرة: مناهج مدرسية، جامعة، لغات، برمجة، رياضيات وعلوم، مهارات مذاكرة، وشهادات مجانية. كل رابط مفحوص."
  },
  ui: {
    brand: "من الصفر",
    brandSub: "مكتبة المصادر",
    guideLink: "الدليل",
    libraryLink: "المكتبة",
    skip: "تخطَّ إلى المحتوى",
    langLabel: "تغيير اللغة",
    kicker: "مصادر مجانية · مفحوصة · تفتح في المصدر",
    title: "مكتبة المصادر",
    lead: "أماكن تذاكر منها فعلًا. كل مدخل هنا رابط مباشر إلى موقع أصحابه، مع سطر يشرح ما يجده فيه، ومن يناسبه، ولغته، وهل هو مجاني. لا ننسخ محتوى أحد ولا نعيد نشره.",
    searchLabel: "ابحث في المكتبة",
    searchPlaceholder: "اسم موقع أو موضوع: رياضيات",
    all: "الكل",
    count: "{n} مصدرًا",
    countOne: "مصدر واحد",
    countOf: "{n} من {total} مصدرًا",
    clearFilter: "امسح الفلتر",
    empty: "لا شيء يطابق بحثك.",
    emptyHint: "جرّب كلمة أقصر، أو اختر «الكل».",
    openLabel: "افتح المصدر",
    note: "كل الروابط فُحصت في ديسمبر 2026 وتفتح في تبويب جديد. المصادر لأصحابها، ونحن نرشّح ولا نستضيف.",
    forLabel: "لمن",
    levelLabel: "المستوى",
    langOfLabel: "لغة المصدر",
    freeLabel: "التكلفة",
    external: "يفتح في موقع آخر"
  },
  categories: [
    { id: "school", name: "المناهج المدرسية" },
    { id: "university", name: "الجامعة والبحث" },
    { id: "languages", name: "اللغات" },
    { id: "code", name: "البرمجة والمهارات الرقمية" },
    { id: "science", name: "الرياضيات والعلوم" },
    { id: "study", name: "المذاكرة والتنظيم" },
    { id: "certificates", name: "شهادات مجانية" }
  ],
  entries: [
    { cat: "school", title: "مدرسة", url: "https://madrasa.org/", desc: "دروس مصورة وتدريبات مرتبة على منهج وزارة التربية والتعليم المصرية، من الابتدائي إلى الثانوية.", audience: "طلاب المدارس وأولياء الأمور", level: "كل المستويات", lang: "العربية", free: "مجاني" },
    { cat: "school", title: "نجوى", url: "https://www.nagwa.com/", desc: "شرح لكل درس في المنهج المصري مع فيديوهات وأسئلة تفاعلية وتقارير عن أدائك.", audience: "طلاب المدارس", level: "كل المستويات", lang: "العربية والإنجليزية", free: "مجاني مع ميزات مدفوعة" },
    { cat: "school", title: "أكاديمية خان بالعربية", url: "https://ar.khanacademy.org/", desc: "رياضيات وعلوم بشرح متدرج وتمارين لا نهائية، مترجمة إلى العربية ومجانية بالكامل.", audience: "طلاب المدارس والمبتدئون", level: "مبتدئ", lang: "العربية", free: "مجاني" },
    { cat: "school", title: "BBC Bitesize", url: "https://www.bbc.co.uk/bitesize", desc: "مراجعة مدرسية بريطانية مرتبة حسب المرحلة والمادة، مفيدة لمن يدرس العلوم بالإنجليزية.", audience: "طلاب المدارس", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني" },
    { cat: "school", title: "CK-12", url: "https://www.ck12.org/student/", desc: "كتب مدرسية مفتوحة وتمارين تفاعلية في الرياضيات والعلوم، تصلح كبديل مجاني للكتب.", audience: "طلاب المدارس والمعلمون", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني" },

    { cat: "university", title: "MIT OpenCourseWare", url: "https://ocw.mit.edu/", desc: "مواد مقررات معهد ماساتشوستس كاملة: محاضرات وواجبات وامتحانات سابقة، بدون تسجيل.", audience: "طلاب الجامعة", level: "متقدم", lang: "الإنجليزية", free: "مجاني" },
    { cat: "university", title: "OpenStax", url: "https://openstax.org/", desc: "كتب جامعية مفتوحة في الفيزياء والكيمياء والاقتصاد والإحصاء وغيرها، بترخيص يسمح بالتحميل.", audience: "طلاب الجامعة", level: "متوسط", lang: "الإنجليزية", free: "مجاني" },
    { cat: "university", title: "Coursera", url: "https://www.coursera.org/", desc: "مقررات من جامعات وشركات، يمكنك حضورها بالاستماع المجاني؛ الشهادة الرسمية مدفوعة.", audience: "طلاب الجامعة وأي متعلم", level: "كل المستويات", lang: "متعدد اللغات", free: "مجاني مع شهادة مدفوعة" },
    { cat: "university", title: "edX", url: "https://www.edx.org/", desc: "مقررات جامعية بنظام الاستماع المجاني، مع مسارات مدفوعة للشهادة والتصحيح.", audience: "طلاب الجامعة", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني مع شهادة مدفوعة" },
    { cat: "university", title: "OpenLearn", url: "https://www.open.edu/openlearn/", desc: "مقررات الجامعة المفتوحة البريطانية مجانًا، مع شهادة حضور مجانية بعد إنهاء المقرر.", audience: "أي متعلم", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني" },
    { cat: "university", title: "Stanford Encyclopedia of Philosophy", url: "https://plato.stanford.edu/", desc: "مرجع فلسفي محكّم يشرح كل مفهوم ومدرسة بمراجع، أفضل من أي ملخص متداول.", audience: "طلاب الفلسفة والعلوم الإنسانية", level: "متقدم", lang: "الإنجليزية", free: "مجاني" },
    { cat: "university", title: "arXiv", url: "https://arxiv.org/", desc: "أبحاث ما قبل النشر في الفيزياء والرياضيات والحاسوب، مجانية ومفتوحة بالكامل.", audience: "الباحثون وطلاب الدراسات العليا", level: "متقدم", lang: "الإنجليزية", free: "مجاني" },
    { cat: "university", title: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", desc: "قاعدة أبحاث الطب والعلوم الحيوية؛ كثير من المقالات له نسخة مجانية كاملة.", audience: "طلاب الطب والعلوم", level: "متقدم", lang: "الإنجليزية", free: "مجاني" },

    { cat: "languages", title: "Duolingo", url: "https://www.duolingo.com/", desc: "تعلّم لغة بدروس قصيرة يومية، مع تطبيق عربي؛ مناسب للبداية وبناء العادة.", audience: "المبتدئون في اللغات", level: "مبتدئ", lang: "متعدد اللغات", free: "مجاني مع إعلانات" },
    { cat: "languages", title: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish", desc: "دروس إنجليزية قصيرة بالصوت والفيديو، مرتبة حسب المستوى، مع تركيز على الاستماع والنطق.", audience: "متعلّمو الإنجليزية", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني" },
    { cat: "languages", title: "British Council LearnEnglish", url: "https://learnenglish.britishcouncil.org/", desc: "دروس وتمارين مرتبة بمستويات واضحة، مع تدريبات قراءة وكتابة وقواعد.", audience: "متعلّمو الإنجليزية", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني" },
    { cat: "languages", title: "DW Learn German", url: "https://learngerman.dw.com/en/overview", desc: "منهج ألماني متكامل من A1 إلى B2 بفيديوهات وتمارين، من إذاعة ألمانيا الدولية.", audience: "متعلّمو الألمانية", level: "مبتدئ", lang: "الإنجليزية والألمانية", free: "مجاني" },
    { cat: "languages", title: "Memrise", url: "https://www.memrise.com/", desc: "بطاقات ومقاطع من متحدثين أصليين، جيد لحفظ المفردات بعد أن تبدأ.", audience: "متعلّمو اللغات", level: "كل المستويات", lang: "متعدد اللغات", free: "مجاني مع ميزات مدفوعة" },

    { cat: "code", title: "freeCodeCamp", url: "https://www.freecodecamp.org/", desc: "منهج برمجة كامل من الصفر بشهادات مجانية ومشاريع تُبنى بيدك.", audience: "المبتدئون في البرمجة", level: "مبتدئ", lang: "الإنجليزية", free: "مجاني" },
    { cat: "code", title: "The Odin Project", url: "https://www.theodinproject.com/", desc: "مسار تطوير ويب كامل يعتمد على مشاريع حقيقية وقراءة توثيق، لا على مشاهدة فيديوهات.", audience: "من يريد تطوير الويب", level: "متوسط", lang: "الإنجليزية", free: "مجاني" },
    { cat: "code", title: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/", desc: "المرجع الرسمي لتقنيات الويب: HTML وCSS وجافاسكربت، بأمثلة تعمل.", audience: "مطورو الويب", level: "كل المستويات", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "code", title: "The Python Tutorial", url: "https://docs.python.org/3/tutorial/", desc: "الدليل الرسمي لبايثون من موقع اللغة نفسه، أوضح من كثير من الدورات المدفوعة.", audience: "المبتدئون في بايثون", level: "مبتدئ", lang: "الإنجليزية", free: "مجاني" },
    { cat: "code", title: "CS50x", url: "https://cs50.harvard.edu/x/", desc: "مقدمة هارفارد لعلوم الحاسب: محاضرات وأوراق تمارين وتصحيح تلقائي، مجانًا.", audience: "طلاب الجامعة والمبتدئون", level: "مبتدئ", lang: "الإنجليزية", free: "مجاني" },
    { cat: "code", title: "Microsoft Learn", url: "https://learn.microsoft.com/en-us/training/", desc: "مسارات تدريبية مجانية في Azure والبيانات والذكاء الاصطناعي، مع تمارين عملية.", audience: "المبتدئون في التقنية", level: "كل المستويات", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "code", title: "roadmap.sh", url: "https://roadmap.sh/", desc: "خرائط طريق مرسومة لكل تخصص تقني، تخبرك بترتيب ما تتعلمه بدل التخبط.", audience: "المبتدئون في البرمجة", level: "مبتدئ", lang: "الإنجليزية", free: "مجاني" },
    { cat: "code", title: "Codewars", url: "https://www.codewars.com/", desc: "تمارين برمجة قصيرة بمستويات، مناسبة للتدريب اليومي بعد أن تتعلم الأساسيات.", audience: "المتدربون على البرمجة", level: "متوسط", lang: "الإنجليزية", free: "مجاني" },

    { cat: "science", title: "Paul's Online Math Notes", url: "https://tutorial.math.lamar.edu/", desc: "شرح مكتوب وكثيف للجبر والتفاضل والتكامل، مع أمثلة محلولة وتمارين، لأي طالب جامعة.", audience: "طلاب الجامعة", level: "متوسط", lang: "الإنجليزية", free: "مجاني" },
    { cat: "science", title: "3Blue1Brown", url: "https://www.3blue1brown.com/", desc: "فيديوهات تشرح التفاضل والجبر الخطي والإحصاء بالصورة، تجعلك ترى الفكرة لا تحفظها.", audience: "طلاب الرياضيات والعلوم", level: "متوسط", lang: "الإنجليزية", free: "مجاني" },
    { cat: "science", title: "PhET Simulations", url: "https://phet.colorado.edu/", desc: "محاكاة تفاعلية للفيزياء والكيمياء والرياضيات، تجرب فيها بنفسك بدل أن تقرأ النتيجة.", audience: "طلاب المدارس والجامعة", level: "كل المستويات", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "science", title: "Desmos", url: "https://www.desmos.com/calculator", desc: "آلة حاسبة بيانية تعمل في المتصفح، تكشف شكل الدالة قبل أن تحل المسألة.", audience: "طلاب الرياضيات", level: "كل المستويات", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "science", title: "GeoGebra", url: "https://www.geogebra.org/", desc: "هندسة تفاعلية وجبر ورسوم، مع مكتبة أنشطة جاهزة للمعلمين والطلاب.", audience: "طلاب الرياضيات والمعلمون", level: "كل المستويات", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "science", title: "Chemistry LibreTexts", url: "https://chem.libretexts.org/", desc: "كتب كيمياء مفتوحة من جامعة كاليفورنيا، مرتبة من الكيمياء العامة إلى العضوية.", audience: "طلاب الكيمياء", level: "متوسط", lang: "الإنجليزية", free: "مجاني" },
    { cat: "science", title: "Physics LibreTexts", url: "https://phys.libretexts.org/", desc: "مرجع فيزياء مفتوح يغطي الميكانيكا والكهرباء والكهرومغناطيسية، مع مسائل محلولة.", audience: "طلاب الفيزياء", level: "متقدم", lang: "الإنجليزية", free: "مجاني" },
    { cat: "science", title: "Wolfram MathWorld", url: "https://mathworld.wolfram.com/", desc: "قاموس موسوعي للمصطلحات الرياضية، تعود إليه حين تصادف تعريفًا لا تفهمه.", audience: "طلاب الرياضيات", level: "متقدم", lang: "الإنجليزية", free: "مجاني" },

    { cat: "study", title: "The Learning Scientists", url: "https://www.learningscientists.org/", desc: "ملخصات وملصقات لست استراتيجيات مذاكرة مثبتة بالبحث، جاهزة للطباعة.", audience: "أي متعلم", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني" },
    { cat: "study", title: "Learning How to Learn", url: "https://www.coursera.org/learn/learning-how-to-learn", desc: "دورة شهيرة تشرح كيف تعمل الذاكرة والتركيز والتسويف، يمكن حضورها بالاستماع المجاني.", audience: "أي متعلم", level: "مبتدئ", lang: "متعدد اللغات", free: "مجاني مع شهادة مدفوعة" },
    { cat: "study", title: "Anki", url: "https://apps.ankiweb.net/", desc: "برنامج بطاقات مجاني يجدول المراجعة تلقائيًا على فواصل متزايدة، للكمبيوتر والهاتف.", audience: "أي متعلم", level: "كل المستويات", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "study", title: "Purdue OWL", url: "https://owl.purdue.edu/", desc: "دليل كتابة أكاديمية وتوثيق المراجع (APA وMLA)، يمنعك من خسارة درجات الشكل.", audience: "طلاب الجامعة", level: "متوسط", lang: "الإنجليزية", free: "مجاني" },
    { cat: "study", title: "Zotero", url: "https://www.zotero.org/", desc: "مدير مراجع مجاني يجمع المصادر ويولّد قائمة المراجع تلقائيًا، يوفّر ساعات في البحث.", audience: "طلاب الجامعة والباحثون", level: "متوسط", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "study", title: "Cornell Learning Strategies Center", url: "https://lsc.cornell.edu/how-to-study/", desc: "أدلة قصيرة وعملية عن المذاكرة والقراءة الفعّالة وإدارة الوقت، من مركز تعليمي جامعي.", audience: "طلاب الجامعة", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني" },

    { cat: "certificates", title: "IBM SkillsBuild", url: "https://skillsbuild.org/", desc: "دورات مجانية في البيانات والأمن السيبراني والمهارات المهنية، مع شارات رقمية بعد الإتمام.", audience: "أي متعلم", level: "مبتدئ", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "certificates", title: "Alison", url: "https://alison.com/", desc: "مئات الدورات المجانية في الصحة والتقنية والإدارة، والشهادة تُطبع مقابل رسوم صغيرة.", audience: "أي متعلم", level: "كل المستويات", lang: "الإنجليزية", free: "مجاني مع شهادة مدفوعة" },
    { cat: "certificates", title: "OpenWHO", url: "https://www.openwho.org/", desc: "دورات منظمة الصحة العالمية في الصحة العامة والأوبئة، مجانية مع شهادة إتمام.", audience: "طلاب الطب والصحة العامة", level: "متوسط", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "certificates", title: "HP LIFE", url: "https://www.life-global.org/", desc: "دورات قصيرة في ريادة الأعمال والتسويق والمالية، بشهادة مجانية بعد كل دورة.", audience: "أي متعلم", level: "مبتدئ", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "certificates", title: "Cisco Networking Academy", url: "https://www.netacad.com/", desc: "أساسيات الشبكات والأمن السيبراني وPython، مسجلة مجانًا وشهاداتها معتمدة في سوق العمل.", audience: "طلاب التقنية", level: "مبتدئ", lang: "متعدد اللغات", free: "مجاني" },
    { cat: "certificates", title: "Grow with Google", url: "https://grow.google/certificates/", desc: "شهادات مهنية في التسويق الرقمي وتحليل البيانات والدعم التقني، مع مسار تعلّم واضح.", audience: "الباحثون عن عمل", level: "مبتدئ", lang: "الإنجليزية", free: "مجاني مع شهادة مدفوعة" }
  ],
  footer: {
    brand: "من الصفر",
    tagline: "مكتبة مصادر مجانية، مختارة ومفحوصة.",
    lines: ["كل المصادر ملك لأصحابها، والروابط تفتح مواقعهم مباشرة.", "فُحصت الروابط في ديسمبر 2026."]
  }
};
