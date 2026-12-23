/* =========================================================
   EYAD'S UNIVERSE — البيانات
   ---------------------------------------------------------
   كل ما يخص الهوية والكتب في هذا الملف.
   لتغيير الاسم الظاهر على الموقع: عدّل brand.name هنا فقط.
   كل الكتب والأوصاف والاقتباسات والشخصيات والفصول أدناه
   مأخوذة من نصوص الكتب نفسها (ملفات PDF المرفقة).
   ========================================================= */

window.EYAD = {
  brand: {
    name: "إياد",                 // ← الاسم الظاهر على الموقع (مكان واحد)
    latin: "EYAD'S UNIVERSE",
    title: "عالم إياد الأدبي",
    monogram: "EM",
    role: "مؤلف وصاحب الرؤية الإبداعية",
    tagline: "ثلاثة عوالم. كل بوابة منها حكاية.",
    intro:
      "موقع واحد يجمع ثلاثة عوالم: رحلة إلى الفضاء، صحراء تخفي كتابًا بلا عنوان، ومدينة يابانية ينتظر فيها أحدهم قطارًا.",
    email: ""
  },

  books: [
    {
      id: "hayth",
      title: "حيث لا نصل",
      latin: "",
      genre: "خيال علمي",
      genreShort: "خيال علمي",
      accent: "#7C86FF",
      accentSoft: "rgba(124,134,255,.45)",
      cover: "assets/img/cover-hayth.jpg",
      coverMini: "assets/img/cover-hayth-mini.jpg",
      world: "world-hayth.html",
      pdf: "assets/books/hayth-la-nasil.pdf",
      pages: 146, firstChapter: 9,
      order: "١",
      tagline: "رسالة تُرسل إلى المجهول، ولا أحد يعرف إن كانت وصلت.",
      blurb:
        "حكاية عن إيريم، فتاة هادئة تحب أن تفهم قبل أن تتكلم، تحمل حلمًا أكبر من صوتها، وتجد نفسها قائدة لرحلة لم تخطط لها. وهي أيضًا حكاية عن الذين يبقون على الأرض: عن الأمهات والآباء، وعن الأصوات التي تنادي في الظلام دون جواب.",
      epigraph: { text: "وإلى كل من ظلّ ينتظر على الأرض، ولم يتوقف عن قول: نحن هنا.", by: "الإهداء" },
      characters: [
        { name: "إيريم", nameEn: "Irem", role: "بطلة الحكاية", desc: "فتاة من الدار البيضاء، هادئة، تحب أن تفهم قبل أن تتكلم، وتحمل حلمًا أكبر من صوتها." },
        { name: "إيفن", nameEn: "Even", role: "رفيقها", desc: "روبوت بحجم طفل صغير، وصل إلى بيتهم وهي في الخامسة. كبر معها، وبقي صوته وعيناه كما هما." },
        { name: "سلمى", nameEn: "Salma", role: "صديقة", desc: "زميلتها في مقرر الملاحة المدارية: سريعة الكلام، سريعة الضحك، من النوع الذي يدخل القاعة فيعرف الجميع أنه دخل." },
        { name: "رنا", nameEn: "Rana", role: "الاتصالات والبيانات", desc: "من فريق البعثة: هادئة في معظم الوقت، تعمل في ركنها بين شاشاتها، وأول من يسمع ما يأتي من الأرض." },
        { name: "لُجين", nameEn: "Lujain", role: "من غرفة التحكم الأرضية", desc: "صوت الدار البيضاء في السمّاعات: دافئ وواضح، يتابع الرحلة من الأرض." },
        { name: "دانيال رويز", nameEn: "Daniel Ruiz", role: "عالم كواكب وجيولوجيا", desc: "من أصحاب الملفات في البعثة، والوحيد الذي ترك في ملفه ما يشبه خطة عمل." },
        { name: "سارين", nameEn: "Sareen", role: "من فريق البرج", desc: "الصوت الذي يحمل الأخبار الكبيرة من الأرض إلى المدار." }
      ],
      quotes: [
        { text: "لا يُرى من النجوم إلا ضوؤها، وضوؤها يخرج منها قبل أن نولد بزمن طويل. قد يكون النجم الذي ننظر إليه الليلة قد انطفأ منذ آلاف السنين، ولا نعرف ذلك، ونظل نراه كأنه حاضر.", ref: "من المقدمة" },
        { text: "نحن هنا، ولن نذهب إلى أي مكان.", ref: "لُجين — من الفصل الثامن" },
        { text: "وإلى كل من ظلّ ينتظر على الأرض، ولم يتوقف عن قول: نحن هنا.", ref: "الإهداء" }
      ],
      map: {
        title: "خريطة الرحلة",
        sub: "المحطات التي يمرّ بها النص، بالترتيب — من الأرض إلى آخر ما في الخرائط.",
        items: [
          { k: "الأرض", title: "الدار البيضاء", desc: "بيت إيريم، وغرفة التحكم الأرضية التي تُسمَع منها الأصوات." },
          { k: "الباب", title: "برنامج رواد الفضاء", desc: "رسالة قبول تصل إلى هاتفها، وتغيّر ما بعدها." },
          { k: "المدار", title: "فيلاريس", desc: "اسم البعثة التي تُنادى في السمّاعات: «فيلاريس، هل تسمعونني؟»" },
          { k: "المجهول", title: "أرثون", desc: "كوكب يدور حول نجم بعيد، في مجرة صغيرة على أطراف ما يمكن لمركبة بشرية أن تصل إليه." }
        ]
      },
      chapters: [
        { n: "—", title: "مقدمة", page: 8 },
        { n: "١", title: "الخامس والعشرون من يوليو", page: 9 },
        { n: "٢", title: "ما لا يُقال", page: 18 },
        { n: "٣", title: "الخبر", page: 28 },
        { n: "٤", title: "ما سقط من السماء", page: 37 },
        { n: "٥", title: "الملف", page: 49 },
        { n: "٦", title: "أربعة أسماء", page: 60 },
        { n: "٧", title: "الكوكب الذي لم يكن في الخرائط", page: 69 },
        { n: "٨", title: "فيلاريس", page: 81 },
        { n: "٩", title: "أرثون", page: 93 },
        { n: "١٠", title: "ما لم يُكتب في السجل", page: 103 },
        { n: "١١", title: "أحد عشر أسبوعًا", page: 117 },
        { n: "١٢", title: "حيث لا نصل", page: 130 },
        { n: "—", title: "خاتمة", page: 145 }
      ],
      notes:
        "الفكرة والعالم والشخصيات والقرارات السردية من تأليف المؤلف، والنص نُفّذ بمساعدة الذكاء الاصطناعي بتوجيه منه — كما ورد في صفحة حقوق الكتاب."
    },
    {
      id: "lost",
      title: "Lost Horizon",
      latin: "LOST HORIZON",
      genre: "مغامرة وغموض",
      genreShort: "مغامرة وغموض",
      accent: "#D89A4E",
      accentSoft: "rgba(216,154,78,.45)",
      cover: "assets/img/cover-lost.jpg",
      coverMini: "assets/img/cover-lost-mini.jpg",
      world: "world-lost.html",
      pdf: "assets/books/lost-horizon.pdf",
      pages: 49, firstChapter: 8,
      order: "٢",
      tagline: "بعض الكتب لا تُكتب. بل يُعثر عليها.",
      blurb:
        "تبدأ الحكاية بكتاب من نوع لا يُفتح إلا مرة واحدة، وبأخوين لم يكن مقدَّرًا لأيّ منهما أن يفتحه وحده: أحدهما لم يستطع مقاومة باب مغلق، والآخر لم يحتمل أن يتركه يعبره بمفرده. بين أهرامات وليالي صحراء وحارث عجوز يعرف أكثر مما يقول، هذه قصة عن يدٍ تفلت، وعن كل ما قد يفعله المرء ليمسك بها من جديد.",
      epigraph: { text: "ما زلتُ ممسكًا بيدك يا عمر. انتظرني.", by: "آدم" },
      characters: [
        { name: "آدم", nameEn: "Adam", role: "أحد الأخوين", desc: "الأخ الذي لم يحتمل أن يترك أخاه يعبر الباب المغلق بمفرده، والذي ظلّ ممسكًا بيده." },
        { name: "عمر", nameEn: "Omar", role: "الأخ الآخر", desc: "الذي لم يستطع مقاومة باب مغلق، والذي يدور حوله انتظار الحكاية كلها." },
        { name: "تارا", nameEn: "Tara", role: "حفيدة صاحب المكتبة", desc: "فتاة في مقتبل العمر، تشعّ عيناها بذكاء حاد وفضول لا ينتهي، وتشعر أن جدّها ليس كباقي الأجداد." },
        { name: "نديم", nameEn: "Nadeem", role: "حاضر دائمًا", desc: "يجلس على الكرسي الخشبي بجانب النافذة في صمته المعتاد، كأن الغرفة لم تكن لتكتمل بدونه." },
        { name: "الجد", nameEn: "The grandfather", role: "صاحب المكتبة", desc: "الرجل المسنّ الذي يرى ما وراء جدران غرفته، ويعرف أكثر مما يقول." },
        { name: "سكار", nameEn: "Skar", role: "الخصم", desc: "شخص يظنّ نفسه مجرد رجل انتظر طويلًا." }
      ],
      quotes: [
        { text: "بعض الكتب لا تُكتب. بل يُعثر عليها.", ref: "من المقدمة" },
        { text: "تحت الرمال والأحجار، هذه قصة عن يدٍ تفلت، وعن كل ما قد يفعله المرء ليمسك بها من جديد.", ref: "من المقدمة" },
        { text: "ما زلتُ ممسكًا بيدك يا عمر. انتظرني.", ref: "الإهداء — آدم" }
      ],
      map: {
        title: "خط السير",
        sub: "محطات الجزء الأول، كما تظهر في فهرس الكتاب.",
        items: [
          { k: "البداية", title: "غبار الزمن", desc: "مكتبة قديمة، ساعة حائطية خشبية، ورجل مسنّ ينظر إلى ما لا يراه أحد." },
          { k: "ما وراء الباب", title: "أسري الفراعنة", desc: "أهرامات وليالٍ صحراوية، وحارث عجوز يعرف أكثر مما يقول." },
          { k: "الطريق", title: "طريق الأحجار المفقودة", desc: "الطريق الذي يبدأ به البحث عن ما سقط من اليد." },
          { k: "العتبة", title: "البوابة المظلمة", desc: "الباب الذي لا يُفتح إلا مرة واحدة." },
          { k: "العودة", title: "عودة منكسرة", desc: "ما يعود به من عبر، وما يتركه خلفه." },
          { k: "التالي", title: "إلى الأفق التالي", desc: "نهاية الجزء الأول، وبداية ما بعده." }
        ]
      },
      chapters: [
        { n: "—", title: "الكتاب الذي بلا عنوان", page: 7 },
        { n: "١", title: "غبار الزمن", page: 8 },
        { n: "٢", title: "أسري الفراعنة", page: 13 },
        { n: "٣", title: "ظلال في الصحراء", page: 19 },
        { n: "٤", title: "طريق الأحجار المفقودة", page: 26 },
        { n: "٥", title: "البوابة المظلمة", page: 37 },
        { n: "٦", title: "عودة منكسرة", page: 42 },
        { n: "—", title: "إلى الأفق التالي", page: 48 }
      ],
      notes:
        "هذا هو الجزء الأول من الحكاية، وينتهي عند أفق مفتوح. الفكرة والعالم والشخصيات من تأليف المؤلف، والنص نُفّذ بمساعدة الذكاء الاصطناعي بتوجيه منه."
    },
    {
      id: "matha",
      title: "ماذا تنتظر؟",
      latin: "",
      genre: "حكاية إنسانية",
      genreShort: "حكاية إنسانية",
      accent: "#E0705A",
      accentSoft: "rgba(224,112,90,.45)",
      cover: "assets/img/cover-matha.jpg",
      coverMini: "assets/img/cover-matha-mini.jpg",
      world: "world-matha.html",
      pdf: "assets/books/matha-tantazir.pdf",
      pages: 108, firstChapter: 8,
      order: "٣",
      tagline: "هاروتو ليس بطلًا. لا ينقذ العالم، ولا ينتصر في لحظة كبرى واحدة.",
      blurb:
        "هاروتو شاب يعيش في أوساكا، في مدينة لم تكن مميزة عند الآخرين، لكنها كانت بالنسبة له أكثر من مجرد مكان. قصة تمضي بين مدينتين وبضع محطات، عن أشياء صغيرة لا ينساها أحد، وعن سؤال بسيط لا مفرّ منه: ماذا تنتظر؟",
      epigraph: { text: "قلتِ لي أن أكفّ عن هذا العبث. وكنتِ محقّة. شكرًا لك.", by: "هاروتو" },
      characters: [
        { name: "هاروتو", nameEn: "Haruto", role: "صاحب الحكاية", desc: "شاب هادئ يتردّد، يحب الأشياء التي يعرف أنها ستحدث، ويعيش في أوساكا حيث الشوارع التي حفظ خطواتها." },
        { name: "ميساكي", nameEn: "Misaki", role: "شخصية محورية", desc: "أحيانًا لا تبدأ القصة عندما يقع أحدهم في الحب، بل عندما يبدأ شخص آخر في النظر إليه بطريقة مختلفة." },
        { name: "سايوري", nameEn: "Sayuri", role: "شخصية محورية", desc: "من الناس الذين يدخلون حياتنا ليس لأنهم سيبقون فيها، بل لأنهم يرون شيئًا داخلنا قبل أن نراه نحن." },
        { name: "نانامي", nameEn: "Nanami", role: "والدته", desc: "صوتها يأتي من خارج الغرفة، وتضع الإفطار على الطاولة، وتقول الجملة نفسها دائمًا." },
        { name: "تاكِرو", nameEn: "Takero", role: "والده", desc: "رجل هادئ، يجلس في الجهة الأخرى من الطاولة يقرأ الأوراق قبل الذهاب إلى العمل." }
      ],
      quotes: [
        { text: "كل واحدٍ منا وقف يومًا في مكانٍ ما، وانتظر.", ref: "من المقدمة" },
        { text: "هاروتو ليس بطلًا. لا ينقذ العالم، ولا ينتصر بشجاعة في لحظة كبرى واحدة. إنه هادئ، يتردّد، ويترك قطارًا يرحل وقلبه ما يزال في يده.", ref: "من المقدمة" },
        { text: "قلتِ لي أن أكفّ عن هذا العبث. وكنتِ محقّة. شكرًا لك.", ref: "الإهداء — هاروتو" }
      ],
      map: {
        title: "المحطات",
        sub: "خط سير الحكاية كما تظهر في فهرس الكتاب.",
        items: [
          { k: "البداية", title: "أوساكا", desc: "المدينة التي لم تكن مميزة عند الآخرين، وكانت بالنسبة له أكثر من مجرد مكان." },
          { k: "الانتقال", title: "طوكيو", desc: "أول يوم في مدينة أخرى، وشعور لا يعرف اسمه بعد." },
          { k: "الناس", title: "ميساكي وسايوري", desc: "من يدخلون الحياة ويرون شيئًا فيها قبل صاحبها." },
          { k: "القطار", title: "القطار الذي لم أركبه", desc: "لحظة لا يعود بعدها الانتظار كما كان." },
          { k: "النهاية", title: "بعد آخر قطار", desc: "آخر صفحة في الحكاية، وأول صفحة بعدها." }
        ]
      },
      chapters: [
        { n: "—", title: "قبل أن تبدأ", page: 7 },
        { n: "١", title: "ماذا تنتظر؟", page: 8 },
        { n: "٢", title: "المدينة التي تركتها", page: 15 },
        { n: "٣", title: "أول يوم في طوكيو", page: 21 },
        { n: "٤", title: "شعور لا أعرف اسمه", page: 26 },
        { n: "٥", title: "حين بدأت ألاحظها", page: 30 },
        { n: "٦", title: "أشياء صغيرة لا ينساها أحد", page: 35 },
        { n: "٧", title: "ما الذي أريده حقًّا؟", page: 39 },
        { n: "٨", title: "صديق جديد", page: 43 },
        { n: "٩", title: "الأسئلة التي لا أطرحها", page: 48 },
        { n: "١٠", title: "محطة أخرى", page: 53 },
        { n: "١١", title: "ميساكي", page: 57 },
        { n: "١٢", title: "أشياء لم أقلها", page: 61 },
        { n: "١٣", title: "الانتظار", page: 66 },
        { n: "١٤", title: "حين بدأت أفهم", page: 70 },
        { n: "١٥", title: "سايوري", page: 74 },
        { n: "١٦", title: "القطار الذي لم أركبه", page: 79 },
        { n: "١٧", title: "ليس ذنب أحد", page: 83 },
        { n: "١٨", title: "أنا أيضًا كنت مخطئًا", page: 88 },
        { n: "١٩", title: "النهاية التي لم أتوقعها", page: 93 },
        { n: "٢٠", title: "الجواب", page: 97 },
        { n: "٢١", title: "لم أعد أنتظر", page: 101 },
        { n: "—", title: "بعد آخر قطار", page: 107 }
      ],
      notes:
        "حكاية إنسانية قصيرة تقع بين أوساكا وطوكيو. الفكرة والشخصيات والعالم من تأليف المؤلف، والنص نُفّذ بمساعدة الذكاء الاصطناعي بتوجيه منه."
    }
  ],

  /* مسارات «اختر مسارك» — تجربة إضافية غير رسمية.
     المحتوى هنا مؤقت/تجريبي، ومكتوب ليكون محايدًا بلا أحداث من الكتب. */
  paths: {
    note: "تجربة إضافية غير رسمية — ليست جزءًا من أحداث الكتب.",
    start: "q1",
    nodes: {
      q1: {
        q: "أنت واقف على حافة شيء لا تعرف ما وراءه. أول خطوة تكون…",
        options: [
          { label: "إلى الأمام، بلا خريطة", next: "q2a", icon: "compass" },
          { label: "إلى الخلف، لتتأكد أولًا", next: "q2b", icon: "book" }
        ]
      },
      q2a: {
        q: "الطريق يفتح بابًا، والباب يفتح ضوءًا. تفعل ماذا؟",
        options: [
          { label: "أدخل قبل أن يُغلق", next: "end1", icon: "arrow" },
          { label: "أقف وأسمع الصوت القادم من الداخل", next: "end2", icon: "star" }
        ]
      },
      q2b: {
        q: "تعود لتقرأ سطرًا واحدًا فقط قبل أن تقرر. أي سطر تختار؟",
        options: [
          { label: "«نحن هنا»", next: "end2", icon: "star" },
          { label: "«انتظرني»", next: "end3", icon: "clock" }
        ]
      },
      end1: {
        title: "مسار الدخول",
        text: "من يدخل أولًا يرى ما لا يراه المنتظرون. لكنه لا يجد من يحكي له ما رآه.",
        end: true
      },
      end2: {
        title: "مسار الأصوات",
        text: "الصوت الذي يصل من بعيد يعني أن أحدًا هناك ما زال يرسل. وأنت ما زلت تسمع.",
        end: true
      },
      end3: {
        title: "مسار الانتظار",
        text: "أن تنتظر ليس أن تتوقف؛ أحيانًا هو أطول طريق يمكن أن تسلكه نحو شيء لم يرحل بعد.",
        end: true
      }
    }
  }
};

/* =========================================================
   English layer — the site's own copy in English.
   The novels themselves are not translated: Arabic titles stay,
   quotes keep the Arabic line with an English line under it.
   ========================================================= */
window.EYAD.en = {
  brand: {
    name: "Eyad",
    title: "Eyad's Literary Universe",
    role: "Author and creative visionary",
    tagline: "Three worlds. Every doorway is a story.",
    intro: "One site, three worlds: a journey into space, a desert hiding a book with no title, and a Japanese city where someone is waiting for a train."
  },

  ui: {
    "الرئيسية": "Home",
    "العوالم": "Worlds",
    "المكتبة": "Library",
    "عن المؤلف": "About the author",
    "أي رواية أبدأ؟": "Which book do I start with?",
    "ابحث في الموقع": "Search the site",
    "تبديل الوضع": "Toggle theme",
    "القائمة": "Menu",
    "إغلاق": "Close",
    "إغلاق البحث": "Close search",
    "البحث": "Search",
    "ابحث في العوالم والكتب والفصول…": "Search worlds, books and chapters…",
    "كلمة البحث": "Search term",
    "اكتب اسم رواية، شخصية، فصل، أو كلمة من اقتباس…": "Type a novel, a character, a chapter, or a word from a quote…",
    "تجاوز إلى المحتوى": "Skip to content",
    "تجاوز إلى الصفحة": "Skip to the page",
    "ثلاثة عوالم. كل بوابة منها حكاية.": "Three worlds. Every doorway is a story.",
    "مؤلف وصاحب الرؤية الإبداعية": "Author and creative visionary",
    "اكتشف العوالم": "Explore the worlds",
    "مكتبة الأعمال": "The library",
    "اكتشف المزيد": "Scroll to explore",
    "العوالم الثلاثة": "The three worlds",
    "اختر البوابة التي تناسبك": "Choose your doorway",
    "لكل رواية عالمها: فضاء بارد فيه ضوء بعيد، صحراء تنتظر من يفتح كتابها، ومدينة يابانية يقف فيها أحدهم على رصيف القطار.": "Each novel has its own world: cold space with a distant light, a desert waiting for whoever opens its book, and a Japanese city where someone stands on a station platform.",
    "خيال علمي": "Science fiction",
    "مغامرة وغموض": "Adventure & mystery",
    "حكاية إنسانية": "A human story",
    "ادخل العالم": "Enter the world",
    "اقرأ الكتاب": "Read the book",
    "اقرأ أول فصل": "Read the first chapter",
    "تجربة تفاعلية": "Interactive",
    "اختر مسارك": "Choose your path",
    "لحظة واحدة، وقراران. اختر طريقك واعرف إلى أين ينتهي بك.": "One moment, two decisions. Pick your road and see where it ends.",
    "موقع واحد يجمع ثلاثة عوالم.": "One site, three worlds.",
    "الموقع": "Site",
    "القارئ": "Reader",
    "— جميع الحقوق محفوظة.": "All rights reserved.",
    "صُمّم هذا الموقع ليجمع الأعمال في مكان واحد.": "Built to gather the works in one place.",
    "العودة إلى العوالم": "Back to the worlds",
    "استكشف العالم": "Explore the world",
    "الشخصيات": "Characters",
    "الاقتباسات": "Quotes",
    "خريطة العالم": "World map",
    "الفصول": "Chapters",
    "أسماء كما وردت في نص الكتاب.": "Names as they appear in the book.",
    "اضغط على أي فصل لتفتحه في القارئ عند صفحته.": "Tap any chapter to open it in the reader at its page.",
    "من الكتاب": "From the book",
    "صفحة": "pages",
    "عالم": "World",
    "خلف الكواليس — ملاحظات المؤلف": "Behind the scenes — author's notes",
    "كيف كُتب هذا العمل:": "How this work was written:",
    "هذه المساحة مخصّصة لملاحظات المؤلف عن الكتابة والرحلة؛ يمكن إضافة أي نص جديد هنا في أي وقت.": "This space is for the author's notes on the writing and the journey; new text can be added here at any time.",
    "عوالم أخرى": "Other worlds",
    "أكمل الرحلة": "Continue the journey",
    "مقدمة": "Introduction",
    "خاتمة": "Epilogue",
    "إهداء": "Dedication",
    "كل الأعمال": "All works",
    "ثلاثة كتب، تُقرأ كاملة من الموقع. يُحفظ موضع قراءتك في هذا المتصفح وحده، بلا حساب.": "Three books, read in full on the site. Your place is saved in this browser only, with no account.",
    "لم تبدأ بعد": "Not started yet",
    "اقرأ": "Read",
    "العالم": "World",
    "الفلسفة الإبداعية": "The creative philosophy",
    "كيف تُصنع الحكاية": "How a story is made",
    "من الفكرة إلى الورق": "From idea to page",
    "كل عمل يبدأ من فكرة واحدة واضحة في رأسي، ثم يُبنى حولها العالم والشخصيات. النص يُنفّذ بمساعدة الذكاء الاصطناعي بتوجيه مني، حتى يخرج بالشكل الذي أريده.": "Every work starts from one clear idea in my head, and the world and characters are built around it. The text is executed with the help of AI under my direction, until it comes out in the shape I want.",
    "بين اليومي والكبير": "Between the everyday and the vast",
    "أحب أن تتحرك الحكايات بين تفاصيل صغيرة يعرفها الجميع، وأسئلة كبيرة لا إجابة نهائية لها: الانتظار، الفقد، وما لا نصل إليه.": "I like stories to move between small details everyone knows and large questions with no final answer: waiting, loss, and what we never reach.",
    "القارئ شريك": "The reader is a partner",
    "الكتب هنا كاملة، بلا حساب ولا حجب. يمكنك البدء من أي فصل، والرجوع في أي وقت إلى الصفحة التي توقفت عندها.": "The books here are complete, with no account and no paywall. You can start at any chapter, and return at any time to the page where you stopped.",
    "الأعمال": "Works",
    "ثلاثة عوالم": "Three worlds",
    "افتح المكتبة": "Open the library",
    "الكتاب": "Book",
    "جاري تحميل الكتاب…": "Loading the book…",
    "لحظات وتظهر الصفحة الأولى.": "The first page is about to appear.",
    "أكمل من صفحة": "Continue from page",
    "الفهرس": "Contents",
    "رجوع إلى المكتبة": "Back to the library",
    "الصفحة السابقة": "Previous page",
    "السابق": "Previous",
    "الصفحة التالية": "Next page",
    "التالي": "Next",
    "تصغير": "Zoom out",
    "تكبير": "Zoom in",
    "حفظ علامة": "Bookmark",
    "علامة": "Bookmark",
    "ملء الشاشة": "Fullscreen",
    "فتح ملف PDF": "Open the PDF",
    "ملف PDF": "PDF",
    "٤٠٤": "404",
    "هذه الصفحة ليست جزءًا من أي عالم. قد يكون الرابط قديمًا، أو أن الباب الذي تبحث عنه لم يُفتح بعد.": "This page is not part of any world. The link may be old, or the door you are looking for has not opened yet.",
    "العودة إلى الرئيسية": "Back to home",
    "الصفحة غير موجودة": "Page not found",
    "إياد": "Eyad",
    "تم نسخ الرابط": "Link copied",
    "نسخ الرابط": "Copy link",
    "أكمل": "Continue",
    "توقفت عند صفحة": "Stopped at page",
    "قراءة": "Reading",
    "شخصية": "Character",
    "اقتباس": "Quote",
    "فصل": "Chapter",
    "صفحة": "Page",
    "صفحة واحدة": "page",
    "نتيجة": "results",
    "لا شيء يطابق": "Nothing matches",
    "تم حفظ علامة عند صفحة": "Bookmark saved at page",
    "تم إزالة العلامة": "Bookmark removed",
    "تعذّر فتح الملف داخل الصفحة.": "The file could not be opened inside the page.",
    "هذا يحدث عادةً عند فتح الموقع من الملفات مباشرة بدل سيرفر. يمكنك فتح الكتاب من زر PDF أعلى الصفحة.": "This usually happens when the site is opened from local files instead of a server. You can open the book with the PDF button at the top of the page.",
    "تعذّر تحميل محرّك القراءة.": "The reading engine could not be loaded.",
    "يمكنك فتح ملف الكتاب مباشرة من الزر أعلى الصفحة.": "You can open the book file directly with the button at the top of the page.",
    "التبديل إلى الوضع الليلي": "Switch to dark mode",
    "التبديل إلى الوضع النهاري": "Switch to light mode"
  },

  books: {
    hayth: {
      title: "Where We Don't Reach",
      genre: "Science fiction",
      tagline: "A message sent into the unknown, and no one knows if it arrived.",
      blurb: "The story of Irem, a quiet girl who likes to understand before she speaks, carries a dream bigger than her voice, and finds herself leading a journey she never planned. It is also the story of those who stay on the ground: mothers and fathers, and the voices calling into the dark with no answer.",
      firstChapter: 9,
      epigraphEn: "And to everyone who kept waiting on Earth, and never stopped saying: we are here.",
      epigraphByEn: "Dedication",
      quotesEn: [
        { text: "We see only the light of the stars, and that light left them long before we were born. The star we look at tonight may have gone out thousands of years ago, and we would not know, and we would keep seeing it as if it were here.", ref: "From the introduction" },
        { text: "We are here, and we are not going anywhere.", ref: "Lujain — chapter eight" },
        { text: "And to everyone who kept waiting on Earth, and never stopped saying: we are here.", ref: "Dedication" }
      ],
      rolesEn: ["The heroine", "Her companion", "A friend", "Communications and data", "From ground control", "Planetary scientist", "From the tower team"],
      mapTitleEn: "The route",
      mapSubEn: "The stations the text passes through, in order — from Earth to the last thing on the maps."
    },
    lost: {
      title: "Lost Horizon",
      genre: "Adventure & mystery",
      tagline: "Some books are not written. They are found.",
      blurb: "The story begins with a book of a kind that opens only once, and with two brothers who were never meant to open it alone: one could not bring himself to break the locked door, and the other could not bear to leave his brother to cross it alone.",
      firstChapter: 8,
      epigraphEn: "I am still holding your hand, Omar. Wait for me.",
      epigraphByEn: "Adam",
      quotesEn: [
        { text: "Some books are not written. They are found.", ref: "From the book" },
        { text: "Under the sand and the stones, this is a story about a hand that slips away, and about everything a person may do to hold it again.", ref: "From the introduction" },
        { text: "I am still holding your hand, Omar. Wait for me.", ref: "Dedication — Adam" }
      ],
      rolesEn: ["One of the brothers", "The other brother", "The bookshop owner's granddaughter", "Always there", "The bookshop owner", "The antagonist"],
      mapTitleEn: "The route",
      mapSubEn: "The stations of part one, as they appear in the book's contents."
    },
    matha: {
      title: "What Are You Waiting For",
      genre: "A human story",
      tagline: "Every one of us stood somewhere, once, and waited.",
      blurb: "Haruto lives in Osaka, in a city that was not remarkable to others, but was more than just a place to him. A story that moves between two cities, between what a person wants and what a person settles for, and between the trains we take and the ones we let leave.",
      firstChapter: 8,
      epigraphEn: "Every one of us stood somewhere, once, and waited.",
      epigraphByEn: "Dedication",
      quotesEn: [
        { text: "Every one of us stood somewhere, once, and waited.", ref: "From the book" },
        { text: "Haruto is not a hero. He does not save the world, and he does not win with courage in one great moment. He is quiet, he hesitates, and he lets a train leave with his heart still on the platform.", ref: "From the introduction" },
        { text: "You told me to stop this nonsense. And you were right. Thank you.", ref: "Dedication — Haruto" }
      ],
      rolesEn: ["The one whose story this is", "A central figure", "One of the people who walk in", "His mother", "His father"],
      mapTitleEn: "The stations",
      mapSubEn: "The route of the story as it appears in the book's contents."
    }
  }
};
