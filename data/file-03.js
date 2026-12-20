(function () {
  window.AIStudyHubData = window.AIStudyHubData || { files: [] };

  window.AIStudyHubData.files.push({
    id: "file-03",
    code: "ملف 03",
    title: "تقنيات الذكاء الاصطناعي والحوسبة المرنة",
    subtitle: "30 اختيار من متعدد · 30 صح أم خطأ",
    description:
      "الحوسبة المرنة، المنطق الضبابي، الشبكات العصبية، الخوارزميات الجينية، معالجة اللغة والرؤية الحاسوبية.",
    sourceLabel: "60 سؤال (30 اختياري + 30 صح وخطأ)",
    status: "ready",
    questions: [
      {
        id: "f3-q1",
        number: 1,
        question:
          "-------- IS A COMPLEMENTARY APPROACH THAT USES THE VR ENVIRONMENT TO REMOVE STIMULI FROM THE WORK ENVIRONMENT",
        type: "MCQ",
        options: ["AR", "VR", "MR", "DR"],
        correctAnswer: 3,
        explanation:
          "الإجابة الصحيحة هي (DR — Diminished Reality) أي «الواقع المنقوص»؛ لأنه المنهج الذي يزيل أو يخفي المؤثرات غير المرغوب فيها من بيئة العمل لتقليل التشتيت، بخلاف AR الذي يضيف عناصر رقمية، وVR الذي يغمر المستخدم بالكامل.",
        difficulty: null,
      },
      {
        id: "f3-q2",
        number: 2,
        question:
          "--------- are electrical analogues of the biological neural nets",
        type: "MCQ",
        options: ["CNN", "NN", "ANN", "RNN"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (ANN — Artificial Neural Networks) لأن الشبكات العصبية الاصطناعية هي النماذج الكهربائية/الحاسوبية المحاكية للشبكات العصبية البيولوجية، بينما CNN وRNN هما نوعان فرعيان متخصصان من الشبكات العصبية.",
        difficulty: null,
      },
      {
        id: "f3-q3",
        number: 3,
        question:
          "---------- the procedure of transplanting, implementing or infusing a human with cells, tissues or organs from an animal source",
        type: "MCQ",
        options: [
          "Digital Twins",
          "Infusion",
          "Xenotransplantation",
          "Allotransplantation",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Xenotransplantation) لأنها تعني زراعة خلايا أو أنسجة أو أعضاء من مصدر حيواني في جسم الإنسان (بين نوعين مختلفين)، بينما Allotransplantation تعني الزراعة بين أفراد من نفس النوع (إنسان لإنسان).",
        difficulty: null,
      },
      {
        id: "f3-q4",
        number: 4,
        question:
          "----------- collects and aggregates data, and provides a unified location where structured, semi-structured, and unstructured data can live.",
        type: "MCQ",
        options: ["Data lake", "Data warehouse", "Database", "dataset"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (Data lake) لأن بحيرة البيانات تجمع البيانات وتوفر مكانًا موحدًا لتخزين البيانات المنظمة وشبه المنظمة وغير المنظمة بصيغتها الخام، بعكس Data Warehouse التي تركز على البيانات المنظمة والمعالجة.",
        difficulty: null,
      },
      {
        id: "f3-q5",
        number: 5,
        question:
          "------------- and beacons are two special types of sensors commonly seen on factory floors for asset management",
        type: "MCQ",
        options: ["FRID", "RFID", "IoT", "IIoT"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (RFID) لأن بطاقات RFID وإشارات الـ Beacons من أشهر المستشعرات المستخدمة في أرضيات المصانع لتحديد وتتبع الأصول والمعدات، أما FRID فتهجئة خاطئة وIoT/IIoT مفاهيم شبكية أوسع.",
        difficulty: null,
      },
      {
        id: "f3-q6",
        number: 6,
        question:
          "--------------- deals with fuzzy sets and logical connectives for modeling the human-like reasoning problems of the real world",
        type: "MCQ",
        options: [
          "Fuzzy logic",
          "Neural network",
          "Machine learning",
          "Pattern recognition",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (Fuzzy logic) أي المنطق الضبابي؛ لأنه يتعامل مع المجموعات الضبابية والروابط المنطقية لتمثيل التفكير البشري المرن مع القيم غير الدقيقة في العالم الحقيقي.",
        difficulty: null,
      },
      {
        id: "f3-q7",
        number: 7,
        question:
          "--------------- is defined as “systems and assets”, whether physical or logical, so essential to the nation that any disruption of their services could have a serious impact on national security, economic well-being, public health or safety, or any combination of these.",
        type: "MCQ",
        options: [
          "Critical infrastructure",
          "Cloud computing",
          "Connectivity",
          "Ecosystems",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (Critical infrastructure) أي البنية التحتية الحرجة، وهي الأنظمة والأصول المادية والمنطقية الحيوية للدولة التي يؤدي تعطلها إلى خطر كبير على الأمن القومي أو الاقتصاد أو الصحة والسلامة العامة.",
        difficulty: null,
      },
      {
        id: "f3-q8",
        number: 8,
        question:
          "---------------- to adapt to new circumstances and to detect and extrapolate patterns.",
        type: "MCQ",
        options: [
          "Machine learning",
          "Pattern recognition",
          "Knowledge representation",
          "Automated reasoning",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (Machine learning) وهي إحدى القدرات الأربع الكلاسيكية لاختبار تورنج (Turing Test): التعلّم الآلي للتكيف مع الظروف الجديدة واكتشاف الأنماط وتعميمها.",
        difficulty: null,
      },
      {
        id: "f3-q9",
        number: 9,
        question:
          "---------------- to use the stored information to answer questions and to draw new conclusions.",
        type: "MCQ",
        options: [
          "Machine learning",
          "Pattern recognition",
          "Knowledge representation",
          "Automated reasoning",
        ],
        correctAnswer: 3,
        explanation:
          "الإجابة الصحيحة هي (Automated reasoning) أي الاستدلال الآلي؛ فهو الذي يستخدم المعلومات المخزنة للإجابة عن الأسئلة واستنباط استنتاجات جديدة، بينما Knowledge representation تختص بتخزين المعلومات فقط.",
        difficulty: null,
      },
      {
        id: "f3-q10",
        number: 10,
        question:
          "------------------ is a collection of computing tools and techniques, shared by closely related disciplines that include fuzzy logic, artificial neural nets, genetic algorithms.",
        type: "MCQ",
        options: [
          "Fuzzy systems",
          "Soft computing",
          "hard computing",
          "Computing",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Soft computing) لأن الحوسبة المرنة مظلة تجمع تقنيات مثل المنطق الضبابي والشبكات العصبية والخوارزميات الجينية للتعامل مع عدم اليقين والحلول التقريبية، بخلاف Hard computing الصارمة.",
        difficulty: null,
      },
      {
        id: "f3-q11",
        number: 11,
        question:
          "------------------- is the fist phase of execution after the planning stages",
        type: "MCQ",
        options: ["Design", "Verification", "Implementation", "Deployment"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Implementation) لأن التنفيذ هو المرحلة الفعلية الأولى التي تبدأ فيها عملية بناء وتطبيق الخطة بعد الانتهاء من مراحل التخطيط. (ملاحظة: كلمة fist وردت هكذا في النص الأصلي للملف).",
        difficulty: null,
      },
      {
        id: "f3-q12",
        number: 12,
        question:
          "------------------- to store information provided before or during the interrogation.",
        type: "MCQ",
        options: [
          "Machine learning",
          "Pattern recognition",
          "Knowledge representation",
          "Automated reasoning",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Knowledge representation) أي تمثيل المعرفة، وهي القدرة المسؤولة عن تخزين المعرفة والمعلومات التي يعرفها النظام أو يتلقاها أثناء الحوار في اختبار تورنج.",
        difficulty: null,
      },
      {
        id: "f3-q13",
        number: 13,
        question:
          "---------------------- is the culmination of hundreds of OT protocols converging to IP-based communication, making the hardware that controls equipment and production processes more versatile and capable.",
        type: "MCQ",
        options: ["IoMT", "IoT", "IIoT", "IoIT"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (IIoT — Industrial Internet of Things) لأنها تمثل تلاقي بروتوكولات التكنولوجيا التشغيلية (OT) مع اتصالات بروتوكول الإنترنت (IP) داخل المصانع للتحكم بالمعدات وعمليات الإنتاج.",
        difficulty: null,
      },
      {
        id: "f3-q14",
        number: 14,
        question:
          "---------model is a more flexible that can allow for changes to happen throughout the project’s phases",
        type: "MCQ",
        options: ["Design", "Agile", "waterfall", "maintenance"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Agile) لأن نموذج أجايل التكراري يتميز بالمرونة العالية والسماح بإجراء التعديلات طوال مراحل المشروع، بعكس نموذج Waterfall المتسلسل والجامد.",
        difficulty: null,
      },
      {
        id: "f3-q15",
        number: 15,
        question:
          "-------consists of all the organisms and the abiotic pools (or physical environment) with which they interact",
        type: "MCQ",
        options: [
          "ecosystem",
          "abiotic component",
          "Infrastructure",
          "natural ecological system",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (ecosystem) لأن النظام البيئي يتألف من جميع الكائنات الحية (العوامل الحيوية) والبيئة الفيزيائية غير الحية (Abiotic pools) التي تتفاعل معها.",
        difficulty: null,
      },
      {
        id: "f3-q16",
        number: 16,
        question:
          "A ---------- unlike conventional sets, includes all elements of the universal set of the domain but with varying membership values in the interval [0,1]",
        type: "MCQ",
        options: ["PROLOG", "predicate logic", "Fuzzy set", "Fuzzy logic"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Fuzzy set) لأن المجموعة الضبابية — خلافًا للمجموعات التقليدية الثنائية {0,1} — تمنح كل عنصر درجة انتماء (Membership value) تقع ضمن الفترة المتصلة [0,1].",
        difficulty: null,
      },
      {
        id: "f3-q17",
        number: 17,
        question:
          "Advertisers face the --------- of working out how best to place adverts in order.",
        type: "MCQ",
        options: [
          "perennial problem",
          "Advertising problem",
          "marketing problem",
          "Reanneal problem",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (perennial problem) أي «المشكلة المستمرة/المتكررة دائمًا»، وهو التعبير الدقيق الوارد في النص الأصلي لوصف التحدي الدائم الذي يواجه المعلنين في ترتيب وعرض الإعلانات.",
        difficulty: null,
      },
      {
        id: "f3-q18",
        number: 18,
        question:
          "Data that are sitting in warehouses waiting to be analyzed are referred to as ----------",
        type: "MCQ",
        options: [
          "processed data.",
          "analyzing process.",
          "data at rest",
          "data analysis",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (data at rest) أي «البيانات الساكنة»، وهي البيانات المخزنة فعليًا في المستودعات أو قواعد البيانات في انتظار تحليلها أو استخدامها، بخلاف البيانات المتحركة (Data in motion).",
        difficulty: null,
      },
      {
        id: "f3-q19",
        number: 19,
        question:
          "fuzzy tools and techniques have been applied in a specialized belief network, called a -----------",
        type: "MCQ",
        options: [
          "Fuzzy logic",
          "Fuzzy network",
          "Fuzzy neural",
          "Fuzzy Petri net",
        ],
        correctAnswer: 3,
        explanation:
          "الإجابة الصحيحة هي (Fuzzy Petri net)؛ فشَبكة بتري الضبابية هي شبكة اعتقاد متخصصة تدمج أدوات المنطق الضبابي مع شبكات بتري لتمثيل القواعد والاستدلال في ظل عدم اليقين.",
        difficulty: null,
      },
      {
        id: "f3-q20",
        number: 20,
        question:
          "In a ------------- the weights and / or non-linearities in an artificial neural net undergo an adaptation cycle",
        type: "MCQ",
        options: [
          "Learning problem",
          "Validating problem",
          "Adapting problem",
          "Neural net problem",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (Learning problem) لأن جوهر «مشكلة التعلّم» في الشبكات العصبية الاصطناعية هو تعديل الأوزان (Weights) والدوال غير الخطية خلال دورات تكيّف وتدريب متكررة لتحسين الأداء.",
        difficulty: null,
      },
      {
        id: "f3-q21",
        number: 21,
        question:
          "The ------- are required to analyze the sentences by its grammar and are similar with the steps of compilation",
        type: "MCQ",
        options: [
          "morphological steps",
          "Semantic steps",
          "speech analysis steps",
          "syntactic steps",
        ],
        correctAnswer: 3,
        explanation:
          "الإجابة الصحيحة هي (syntactic steps) لأن التحليل النحوي (Syntactic Analysis / Parsing) يفحص تركيب الجمل وفق القواعد اللغوية (Grammar)، وهي خطوة مشابهة لمرحلة تحليل النحو في المترجمات (Compilers).",
        difficulty: null,
      },
      {
        id: "f3-q22",
        number: 22,
        question:
          "The ---------- part of the rules in a rule-based system is searched against the dynamic response of the plant parameters",
        type: "MCQ",
        options: ["antecedent", "fuzzy rule", "system rule", "Holograms"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (antecedent) أي الجزء الشرطي (IF-part / Premise) في القاعدة داخل الأنظمة المبنية على القواعد؛ حيث يُطابق هذا الجزء مع القيم الديناميكية لمعاملات النظام قبل تنفيذ النتيجة.",
        difficulty: null,
      },
      {
        id: "f3-q23",
        number: 23,
        question:
          "The ------------ is referred to incompleteness of knowledge, originates in the knowledge base due to lack of certainty of the pieces of knowledge",
        type: "MCQ",
        options: ["imprecision", "deployment", "verification", "uncertainty"],
        correctAnswer: 3,
        explanation:
          "الإجابة الصحيحة هي (uncertainty) أي «عدم اليقين»؛ وهو ينشأ في قاعدة المعرفة (Knowledge Base) نتيجة نقص اكتمال المعرفة أو ضعف الثقة فيها، بخلاف Imprecision التي ترتبط بنقص دقة البيانات في قاعدة البيانات.",
        difficulty: null,
      },
      {
        id: "f3-q24",
        number: 24,
        question:
          "The ------------- deals with the determination of the methodology by which a successful goal can be achieved from the known initial states",
        type: "MCQ",
        options: [
          "planning problem",
          "acquisition problem",
          "search problems",
          "automation problem",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (planning problem) لأن مشكلة التخطيط في الذكاء الاصطناعي تُعنى بتحديد تسلسل الخطوات والمنهجية المناسبة للانتقال من الحالة الابتدائية المعروفة إلى تحقيق الهدف المطلوب.",
        difficulty: null,
      },
      {
        id: "f3-q25",
        number: 25,
        question:
          "The biotic and abiotic components are linked together through nutrient cycles and -------------",
        type: "MCQ",
        options: [
          "biotic cycles",
          "energy flows",
          "biotic flows",
          "abiotic cycles",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (energy flows) لأن المكونات الحية (Biotic) وغير الحية (Abiotic) في النظام البيئي ترتبط معًا عبر دورات المغذيات وتدفق الطاقة (Energy flows).",
        difficulty: null,
      },
      {
        id: "f3-q26",
        number: 26,
        question:
          "The importance of -------------is to pre-process the image by filtering from noise.",
        type: "MCQ",
        options: [
          "low-level pre-processing",
          "low-level vision",
          "High-level vision",
          "High-level pre-processing",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (low-level vision) لأن الرؤية منخفضة المستوى (Low-level vision) هي المرحلة الأولى في الرؤية الحاسوبية المسؤولة عن المعالجة الأولية للصورة وتنقيتها من الضوضاء (Noise filtering)، بينما الرؤية عالية المستوى تهتم بالتعرف على الأجسام وتفسير المشهد.",
        difficulty: null,
      },
      {
        id: "f3-q27",
        number: 27,
        question:
          "The issue with most ---------- right now is the amount of data that they require to make, especially when done on a large scale",
        type: "MCQ",
        options: ["holobricks", "holographs", "Holograms", "Star Trek"],
        correctAnswer: 1,
        explanation:
          "الإجابة المعتمدة في مفتاح الملف الأصلي هي (holographs)؛ حيث تتطلب تقنيات التصوير المجسم كميات هائلة من البيانات والمعالجة خصوصًا على نطاق واسع.",
        difficulty: null,
        needsReview: true,
        reviewNote:
          "ملاحظة مراجعة: مفتاح الحل في ملف الـ PDF الأصلي حدّد الخيار (B: holographs)، بينما في المقالات التقنية يشيع أيضًا استخدام كلمة (C: Holograms)؛ يُفضَّل مراجعة نص السلايد الأصلي للتأكد من الكلمة المعتمدة حرفيًا في الامتحان.",
      },
      {
        id: "f3-q28",
        number: 28,
        question:
          "The logic of propositions, which was gradually enriched to handle more complex situations of the real world, is called ------------.",
        type: "MCQ",
        options: ["PROLOG", "predicate logic", "Fuzzy set", "Fuzzy logic"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (predicate logic) لأن منطق المحمولات (Predicate Logic) طوّر منطق القضايا (Propositional Logic) بإضافة المتغيرات والمكمّمات (Quantifiers) لتمثيل العلاقات والمواقف الأكثر تعقيدًا.",
        difficulty: null,
      },
      {
        id: "f3-q29",
        number: 29,
        question:
          "The most common operators used in ----------- are crossover and mutation",
        type: "MCQ",
        options: [
          "logic Programming",
          "Intelligent Search",
          "knowledge Acquisition",
          "genetic algorithm",
        ],
        correctAnswer: 3,
        explanation:
          "الإجابة الصحيحة هي (genetic algorithm) لأن عمليتي التزاوج/التصالب (Crossover) والطفرة (Mutation) هما أشهر معاملين أساسيين في الخوارزميات الجينية المستوحاة من التطور البيولوجي.",
        difficulty: null,
      },
      {
        id: "f3-q30",
        number: 30,
        question:
          "WThe ------------ algorithms built with ANN, have been applied in scheduling, knowledge acquisition, planning and analog to digital conversion of data.",
        type: "MCQ",
        options: [
          "supervised learning",
          "Neural network",
          "Unsupervised learning",
          "Machine learning",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Unsupervised learning)؛ فوفق المرجع الدراسي تُستخدم خوارزميات التعلّم غير الموجه المبنية بالشبكات العصبية في الجدولة واكتساب المعرفة والتخطيط والتحويل من تماثلي إلى رقمي. (تم الإبقاء على الخطأ المطبعي WThe كما في الملف الأصلي).",
        difficulty: null,
      },
      {
        id: "f3-q31",
        number: 31,
        question:
          "A digital image can be regarded as a three-dimensional array of pixels containing gray levels corresponding to the intensity of the reflected illumination received by a video camera.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن الصورة الرقمية الرمادية تُعامل كمصفوفة «ثنائية الأبعاد» (Two-dimensional array) من البكسلات تمثل شدة الإضاءة (مستويات الرمادي)، وليست ثلاثية الأبعاد.",
        difficulty: null,
      },
      {
        id: "f3-q32",
        number: 32,
        question:
          "A genetic algorithm is a stochastic algorithm that mimics the natural process of genetic evolution.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "في مفتاح الملف الأصلي تم تعليم الإجابة على أنها (False)، لكن علميًا العبارة صحيحة (True) لأن الخوارزمية الجينية هي بالفعل خوارزمية عشوائية/احتمالية (Stochastic) تحاكي عملية التطور الجيني الطبيعي. يُنصح بمراجعة الدكتورة في هذا السؤال.",
        difficulty: null,
        needsReview: true,
        reviewNote:
          "تحتاج مراجعة مهمة: التعريف العلمي الدقيق للخوارزمية الجينية يطابق هذه العبارة تمامًا (True)، لكن مفتاح الحل المظلَّل في ملف PDF الأصلي وضعها (False). تأكد من الإجابة المعتمدة مع دكتورة المادة.",
      },
      {
        id: "f3-q33",
        number: 33,
        question:
          "A project is a temporary endeavor undertaken to create more services or results.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن التعريف القياسي للمشروع هو جهد مؤقت يُنفَّذ لإنشاء «منتج أو خدمة أو نتيجة فريدة» (a unique product, service, or result) وليس «more services or results».",
        difficulty: null,
        needsReview: true,
        reviewNote:
          "ملاحظة مراجعة: سبب كون العبارة (False) هو استبدال عبارة (a unique product, service, or result) بعبارة (more services or results).",
      },
      {
        id: "f3-q34",
        number: 34,
        question:
          "Acquisition (Elicitation) of knowledge is equally hard for machines as it is for human beings.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ لأن استخلاص المعرفة واكتسابها (Knowledge Acquisition/Elicitation) يُعد من أصعب التحديات للآلات تمامًا كما هو صعب للبشر.",
        difficulty: null,
      },
      {
        id: "f3-q35",
        number: 35,
        question:
          "An artificial neural net is a collection of such electrical neurons connected in different topology.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ فالشبكة العصبية الاصطناعية تتكون بالفعل من مجموعة من العصبونات الكهربائية/الاصطناعية المترابطة وفق بنيات وتوبولوجيات مختلفة.",
        difficulty: null,
      },
      {
        id: "f3-q36",
        number: 36,
        question:
          "Automating a process needs reducing or eliminating the need for human intervention.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ فجوهر أتمتة أي عملية هو تقليل الحاجة إلى التدخل البشري أو الاستغناء عنه بالكامل لتحسين السرعة والدقة.",
        difficulty: null,
      },
      {
        id: "f3-q37",
        number: 37,
        question:
          "Automation is the process where we replace the manual and\\or human intervention for doing a particular task with a computerized system.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ لأن الأتمتة تعني استبدال العمل اليدوي أو التدخل البشري في مهمة محددة بنظام حاسوبي أو آلي ينفذها بكفاءة.",
        difficulty: null,
      },
      {
        id: "f3-q38",
        number: 38,
        question:
          "Bitcoin and digital twins are the two main types of blockchain.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن البيتكوين عملة رقمية تستخدم البلوك تشين، والتوائم الرقمية تقنية محاكاة مختلفة تمامًا؛ أما الأنواع الرئيسية للبلوك تشين فهي العامة (Public) والخاصة (Private) والهجينة.",
        difficulty: null,
      },
      {
        id: "f3-q39",
        number: 39,
        question:
          "Data lakes solve the problem of not being able to track or access data stored in private or limited-access repositories.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة المعتمدة هي (True)؛ إذ تساعد بحيرات البيانات (Data Lakes) في التخلص من صوامع البيانات المعزولة (Data Silos) وتجميع البيانات في مستودع موحد يسهل تتبعها والوصول إليها.",
        difficulty: null,
        needsReview: true,
        reviewNote:
          "ملاحظة مراجعة: الإجابة (True) وفق مفتاح الملف الأصلي باعتبار Data Lakes تحل مشكلة انعزال البيانات، مع مراعاة أن الصلاحيات وحوكمة الوصول تظل مطلوبة عمليًا.",
      },
      {
        id: "f3-q40",
        number: 40,
        question:
          "Data warehouse to store information provided before or during the interrogation.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن تخزين المعلومات المقدَّمة قبل أو أثناء الاستجواب/الحوار هو تعريف «تمثيل المعرفة» (Knowledge Representation) في اختبار تورنج، وليس مستودع البيانات (Data Warehouse).",
        difficulty: null,
      },
      {
        id: "f3-q41",
        number: 41,
        question:
          "DCA is a technology that perform the same role as trees, absorbing carbon dioxide at greater levels while also taking up less land.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن الاختصار الصحيح للتقنية التي تمتص ثاني أكسيد الكربون مباشرة من الهواء هو (DAC — Direct Air Capture)، وليس (DCA).",
        difficulty: null,
      },
      {
        id: "f3-q42",
        number: 42,
        question:
          "Ecological system consists of all the organisms and the abiotic pools with which they interact.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ فالنظام البيئي (Ecological System / Ecosystem) يتكون بالفعل من الكائنات الحية والمكونات الفيزيائية غير الحية التي تتفاعل معها.",
        difficulty: null,
      },
      {
        id: "f3-q43",
        number: 43,
        question:
          'Ecosystem processes are known to "take place at a wide range of scales.',
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ لأن العمليات البيئية تحدث بالفعل عبر نطاق واسع من المقاييس الزمنية والمكانية (من المستوى المجهري حتى المستوى العالمي).",
        difficulty: null,
      },
      {
        id: "f3-q44",
        number: 44,
        question:
          "Hard computing is an emerging approach to computing, which parallels the remarkable ability of the human mind to reason and learn in an environment of uncertainty and imprecision.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن هذا هو تعريف «الحوسبة المرنة» (Soft Computing) التي تحاكي قدرة العقل البشري على التعلم والاستدلال مع عدم اليقين، بينما Hard Computing تعتمد على الدقة الصارمة.",
        difficulty: null,
      },
      {
        id: "f3-q45",
        number: 45,
        question:
          "In ANN the linear activation function yields the sum of the weighted input excitation, while the non-linear inhibiting function attempts to arrest the signal levels of the sum.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ ففي نموذج الخلية العصبية الاصطناعية يُنتج الجزء الخطي مجموع المدخلات الموزونة، بينما تعمل الدالة غير الخطية على كبح أو تحديد مستوى الإشارة الناتجة.",
        difficulty: null,
      },
      {
        id: "f3-q46",
        number: 46,
        question:
          "In antecedent control system, the controller is realized by a set of production rules intuitively set by an expert control engineer.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن النظام المقصود هو «نظام التحكم الضبابي» (Fuzzy Control System) أو نظام التحكم الخبير، وليس «antecedent control system» (فكلمة antecedent تشير فقط للجزء الشرطي من القاعدة).",
        difficulty: null,
      },
      {
        id: "f3-q47",
        number: 47,
        question:
          "In speech analysis, the main problem is to separate the syllables of a spoken word and determine features.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ لأن التحدي الأساسي في تحليل الكلام (Speech Analysis) هو فصل مقاطع الكلمة المنطوقة (Syllables) واستخلاص خصائصها الصوتية بدقة.",
        difficulty: null,
      },
      {
        id: "f3-q48",
        number: 48,
        question:
          "IoT consists of objects that can communicate with one another over networks.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ فإنترنت الأشياء (IoT) يتكون من أشياء وأجهزة مادية قادرة على الاتصال وتبادل البيانات فيما بينها عبر الشبكات.",
        difficulty: null,
      },
      {
        id: "f3-q49",
        number: 49,
        question:
          "Knowledge representation to use the stored information to answer questions and to draw new conclusions.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن استخدام المعلومات المخزنة للإجابة عن الأسئلة واستنباط نتائج جديدة هو وظيفة «الاستدلال الآلي» (Automated Reasoning)، أما تمثيل المعرفة فيختص بالتخزين.",
        difficulty: null,
      },
      {
        id: "f3-q50",
        number: 50,
        question:
          "Machine learning and genetic algorithm have been identified as new tools for plant estimation.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ فوفق النص المرجعي للمادة تم تحديد «المنطق الضبابي والشبكات العصبية» (Fuzzy logic and neural nets) كأدوات جديدة لتقدير سلوك الأنظمة/المحطات (Plant estimation)، وليس Machine learning وGenetic algorithm.",
        difficulty: null,
      },
      {
        id: "f3-q51",
        number: 51,
        question:
          "Natural language processing to enable it to communicate successfully in English.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ فهذه إحدى قدرات اختبار تورنج الأساسية: معالجة اللغة الطبيعية (NLP) لتمكين الآلة من التواصل بنجاح باللغة الإنجليزية (أو أي لغة بشرية).",
        difficulty: null,
      },
      {
        id: "f3-q52",
        number: 52,
        question:
          "Researchers at the company OpenCV have created a software that is able to create images from just worded prompts.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن الجهة التي طورت برنامج توليد الصور من الأوصاف النصية (مثل DALL-E) هي شركة (OpenAI)، وليست مكتبة الرؤية الحاسوبية (OpenCV).",
        difficulty: null,
      },
      {
        id: "f3-q53",
        number: 53,
        question:
          "Sustainable living is becoming a priority for individuals squaring up to the realities of the climate crisis.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ إذ أصبح أسلوب الحياة المستدام أولوية متزايدة للأفراد في مواجهة تداعيات أزمة تغير المناخ.",
        difficulty: null,
      },
      {
        id: "f3-q54",
        number: 54,
        question:
          "The high-level vision system deals with enhancement of details and segmentation.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن تحسين التفاصيل وتجزئة الصورة (Segmentation) من مهام الرؤية متوسطة المستوى (Medium-level vision)، أما الرؤية عالية المستوى فتختص بالتعرف على الأجسام وفهم المشهد.",
        difficulty: null,
      },
      {
        id: "f3-q55",
        number: 55,
        question:
          "The incompleteness of data, called uncertainty, generally appears in the database.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن عدم اكتمال البيانات في قاعدة البيانات يُسمى «عدم الدقة» (Imprecision)، أما «عدم اليقين» (Uncertainty) فيعبر عن عدم اكتمال المعرفة ويظهر في قاعدة المعرفة (Knowledge Base).",
        difficulty: null,
      },
      {
        id: "f3-q56",
        number: 56,
        question:
          "The premise part of the rules in a rule-based system is searched against the dynamic response of the plant parameters.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ لأن كلمة (Premise) مرادفة لكلمة (Antecedent) وتعني الجزء الشرطي للقاعدة الذي يُقارَن بالاستجابة الديناميكية لمعاملات النظام.",
        difficulty: null,
      },
      {
        id: "f3-q57",
        number: 57,
        question:
          "The syntactic steps are required to analyze the sentences by its grammar and are similar with the steps of compilation.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (True)؛ فالخطوات النحوية (Syntactic steps) تحلل الجمل وفق قواعدها اللغوية وتتشابه بالفعل مع خطوات التحليل النحوي في المترجمات (Compilation).",
        difficulty: null,
      },
      {
        id: "f3-q58",
        number: 58,
        question:
          "The syntactic steps are required to analyze the sentences by its grammar and are different with the steps of compilation.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأنها عكس الحقيقة تمامًا (قارن بالسؤال 57)، فخطوات التحليل النحوي متشابهة (Similar) مع خطوات الترجمة البرمجية وليست مختلفة عنها.",
        difficulty: null,
      },
      {
        id: "f3-q59",
        number: 59,
        question:
          "The unsupervised learning algorithms realized with ANN have been successfully applied in control, automation, robotics and computer vision.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ فوفق المرجع الدراسي تُطبق خوارزميات «التعلّم الموجه» (Supervised learning) في التحكم والأتمتة والروبوتات والرؤية الحاسوبية، بينما التعلّم غير الموجه يُستخدم في الجدولة واكتساب المعرفة والتخطيط.",
        difficulty: null,
      },
      {
        id: "f3-q60",
        number: 60,
        question:
          "Waterfall model is a more flexible that can allow for changes to happen throughout the project’s phases.",
        type: "TF",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (False)؛ لأن نموذج الشلال (Waterfall) متسلسل وصارم ويصعب فيه التعديل بعد انتهاء كل مرحلة، أما النموذج المرن الذي يسمح بالتغيير طوال المراحل فهو نموذج (Agile).",
        difficulty: null,
      },
    ],
  });
})();
