(function () {
  window.AIStudyHubData = window.AIStudyHubData || { files: [] };

  window.AIStudyHubData.files.push({
    id: "file-04",
    code: "ملف 04",
    title: "مراجعة شاملة (الفصول 1 إلى 5)",
    subtitle: "التحول الرقمي · الذكاء الاصطناعي · تقنيات المستقبل",
    description:
      "أسئلة متنوعة تغطي الثورة الصناعية الرابعة، والتحول الرقمي، وأسس الذكاء الاصطناعي، والأثر المجتمعي، وتقنيات المستقبل.",
    sourceLabel: "42 سؤال اختيار من متعدد",
    status: "ready",
    questions: [
      {
        id: "f4-q1",
        number: 1,
        question:
          "Which of the following is NOT a reason the fourth industrial revolution is beginning now?",
        type: "MCQ",
        options: [
          "The widespread availability of reliable cloud computing.",
          "The depletion of IPv4 addresses, necessitating the adoption of IPv6.",
          "A significant decrease in the processing power of microcontrollers.",
          "The increasing affordability and accessibility of sensors and actuators.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح لأن قوة معالجة المتحكمات الدقيقة (Microcontrollers) زادت بشكل هائل ولم تنخفض؛ أما توفر السحابة، والانتقال إلى IPv6، وانخفاض أسعار المستشعرات فكلها أسباب حقيقية لانطلاق الثورة الصناعية الرابعة.",
        difficulty: null,
      },
      {
        id: "f4-q2",
        number: 2,
        question:
          "What is the primary benefit of Software as a Service (SaaS), Platform as a Service (PaaS), and Infrastructure as a Service (IaaS) in the context of Industry 4.0?",
        type: "MCQ",
        options: [
          "They completely eliminate the need for in-house IT staff.",
          "They allow organizations to focus on core competencies by optimizing resource utilization.",
          "They guarantee 100% network uptime and resilience.",
          "They replace the need for physical hardware like servers and firewalls.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الأنسب لأن خدمات السحابة (SaaS/PaaS/IaaS) تُحسّن استغلال الموارد وتتيح للمؤسسات التركيز على نشاطها الأساسي بدل إدارة البنية التقنية، بينما لا تلغي فرق تقنية المعلومات كليًا ولا تضمن تشغيلًا 100% بلا انقطاع.",
        difficulty: null,
      },
      {
        id: "f4-q3",
        number: 3,
        question:
          "According to the 2015 ASQ Future of Quality report, how will the nature of organizational boundaries change by 2025?",
        type: "MCQ",
        options: [
          "Boundaries will become more rigid to protect sensitive data.",
          "Boundaries will become more fluid due to increased data availability and transparency.",
          "Boundaries will be eliminated entirely, creating one global organization.",
          "Boundaries will shift to focus primarily on physical locations rather than digital ones.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فوفق تقرير ASQ ستصبح حدود المؤسسات أكثر مرونة وانسيابية (Fluid) بفضل زيادة توفر البيانات والشفافية والتكامل الرقمي.",
        difficulty: null,
      },
      {
        id: "f4-q4",
        number: 4,
        question:
          'What does the term "prosumerism" refer to in the context of Industry 4.0?',
        type: "MCQ",
        options: [
          "Consumers who only purchase products from local producers.",
          "Professional consumers who buy products in bulk.",
          "Customers who engage in co-creation to design and develop the products they want.",
          "A system where producers have complete control over consumer experience.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ فمصطلح (Prosumerism = Producer + Consumer) يشير إلى مشاركة العملاء أنفسهم في تصميم وتطوير المنتجات التي يريدونها (Co-creation).",
        difficulty: null,
      },
      {
        id: "f4-q5",
        number: 5,
        question:
          "The example of Google Traffic illustrates which key principle of Quality 4.0?",
        type: "MCQ",
        options: [
          "Automation",
          "Intelligence",
          "Connectedness",
          "Edge Computing",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C: Connectedness) هو الصحيح لأن خدمة Google Traffic تعتمد على ربط وتجميع بيانات ملايين الهواتف والمركبات لحظيًا لرصد حالة المرور، وهو مثال مباشر على مبدأ الترابط.",
        difficulty: null,
      },
      {
        id: "f4-q6",
        number: 6,
        question:
          "What was the unifying goal of the researchers at the 1956 Dartmouth workshop?",
        type: "MCQ",
        options: [
          "To create the first commercially successful video game.",
          "To develop a universal programming language for AI.",
          "To create machines that could match or exceed the cognitive performance of humans.",
          "To build a robot that could perform household chores.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح لأن مؤتمر دارتموث 1956 (الذي أطلق مجال الذكاء الاصطناعي) جمع الباحثين حول هدف بناء آلات تضاهي أو تتفوق على الأداء المعرفي للإنسان.",
        difficulty: null,
      },
      {
        id: "f4-q7",
        number: 7,
        question:
          'In the 10-level spectrum of automation, what is the primary risk of having "no human in the loop," as illustrated by the automated journal submission example?',
        type: "MCQ",
        options: [
          "The process becomes too slow and inefficient.",
          "The system may make errors that a human would quickly catch, leading to incorrect outcomes.",
          "It becomes impossible to track the process.",
          "The cost of the system becomes prohibitively high.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح لأن غياب العنصر البشري تمامًا عن المراجعة يجعل النظام يمرر أخطاءً واضحة كان الإنسان سيكتشفها فورًا، ما يؤدي إلى نتائج خاطئة.",
        difficulty: null,
      },
      {
        id: "f4-q8",
        number: 8,
        question:
          'In an organizational ecosystem, what is the analogous form of "energy"?',
        type: "MCQ",
        options: ["Data", "People", "Value", "Infrastructure"],
        correctAnswer: 2,
        explanation:
          "الخيار (C: Value) هو الصحيح؛ فكما تتدفق الطاقة في النظام البيئي الطبيعي، فإن «القيمة» (Value) هي المكافئ للطاقة التي تتدفق وتغذي النظام البيئي التنظيمي.",
        difficulty: null,
      },
      {
        id: "f4-q9",
        number: 9,
        question:
          'What is a key characteristic of "critical infrastructure" as defined in the text?',
        type: "MCQ",
        options: [
          "It is always owned and operated by the government.",
          "Its disruption could have a serious impact on national security, economic well-being, or public health.",
          "It consists only of physical assets like roads and power grids.",
          "It is a modern concept that only emerged with the digital age.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح لأن السمة الجوهرية للبنية التحتية الحرجة أن أي تعطل بها يهدد الأمن القومي أو الاقتصاد أو الصحة والسلامة العامة، وتشمل أصولًا مادية ورقمية وليست حكومية فقط.",
        difficulty: null,
      },
      {
        id: "f4-q10",
        number: 10,
        question:
          "What is the main advantage of a software-defined system?",
        type: "MCQ",
        options: [
          "It is always more powerful than specialized hardware.",
          "It eliminates the need for any physical hardware.",
          "It replaces specialized hardware with software, making the system easier to manage and innovate.",
          "It is a legacy system that is no longer used in modern industries.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح لأن الأنظمة المعرّفة بالبرمجيات تستبدل وظائف العتاد المتخصص بالبرمجيات، مما يسهّل الإدارة والتحديث والابتكار السريع دون تغيير الأجهزة باستمرار.",
        difficulty: null,
      },
      {
        id: "f4-q11",
        number: 11,
        question:
          "Which computing paradigm involves processing data as close to the point of capture as possible to minimize latency and costs?",
        type: "MCQ",
        options: [
          "Cloud Computing",
          "Edge Computing",
          "Quantum Computing",
          "High-Performance Computing",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B: Edge Computing) هو الصحيح لأن الحوسبة الطرفية تعالج البيانات بأقرب نقطة لمصدر التقاطها لتقليل زمن التأخير (Latency) وتكلفة نقل البيانات.",
        difficulty: null,
        needsReview: true,
        reviewNote:
          "في ملف الـ PDF الأصلي، ورد نص السؤال رقم 12 (الفرق بين أولويات الأمان في IT وOT) مدمجًا قبل هذا السؤال دون اختيارات، بينما الاختيارات الأربعة المذكورة هنا تخص السؤال رقم 11 (Edge Computing).",
      },
      {
        id: "f4-q13",
        number: 13,
        question: "What is the fundamental purpose of a digital twin?",
        type: "MCQ",
        options: [
          "To create a perfect, one-to-one digital copy of a physical object for aesthetic purposes.",
          "To design, test, and use a virtual version of a system to reduce failures in the physical system.",
          "To replace all physical objects with digital versions.",
          "To create a 3D model for 3D printing.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح لأن الغرض الجوهري من التوأم الرقمي هو تصميم واختبار ومحاكاة نسخة افتراضية من النظام لتقليل الأعطال وتحسين أداء النظام الفيزيائي الفعلي.",
        difficulty: null,
      },
      {
        id: "f4-q14",
        number: 14,
        question:
          "What is the main difference between a data lake and a data warehouse?",
        type: "MCQ",
        options: [
          "A data lake stores only structured data, while a data warehouse stores unstructured data.",
          "A data lake is for long-term storage, while a data warehouse is for short-term storage.",
          "A data warehouse usually has a rigid structure (schema), while a data lake stores data with less initial structure.",
          "A data lake is a physical location, while a data warehouse is a virtual one.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ فمستودع البيانات (Data Warehouse) يفرض هيكلًا ومخططًا صارمًا (Schema) مسبقًا، بينما بحيرة البيانات (Data Lake) تخزن البيانات الخام بهيكلة أولية مرنة وأقل تقييدًا.",
        difficulty: null,
      },
      {
        id: "f4-q15",
        number: 15,
        question:
          'What is the key distinction between "digitization" and "digitalization"?',
        type: "MCQ",
        options: [
          "Digitization is about processes, while digitalization is about products.",
          "Digitization is converting non-digital to digital, while digitalization is applying digitization to every process, product, and service to transform the business model.",
          "Digitization is a short-term goal, while digitalization is a long-term strategy.",
          "There is no difference; the terms are interchangeable.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالرقمنة (Digitization) مجرد تحويل الصيغ غير الرقمية إلى رقمية، بينما التحول الرقمي التشغيلي (Digitalization) يطبق ذلك على كل العمليات والمنتجات والخدمات لتطوير نموذج العمل.",
        difficulty: null,
      },
      {
        id: "f4-q16",
        number: 16,
        question:
          "According to the text, what is the ultimate version of digital transformation?",
        type: "MCQ",
        options: [
          "Automation of a single process.",
          "Adding a new mobile application.",
          "Strategic Transformation, which adds directly to the bottom line and shakes up the business model itself.",
          "Moving all data to the cloud.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ فأعلى صور التحول الرقمي هي «التحول الاستراتيجي» الذي يضيف مباشرةً إلى الأرباح ويعيد تشكيل نموذج العمل نفسه، وليس مجرد أتمتة عملية واحدة أو إطلاق تطبيق.",
        difficulty: null,
      },
      {
        id: "f4-q17",
        number: 17,
        question:
          "Which of the following is NOT one of the main pillars (3P + 1F) for Digital Transformation?",
        type: "MCQ",
        options: ["People", "Product", "Platform", "Funds"],
        correctAnswer: 2,
        explanation:
          "الخيار (C: Platform) هو الصحيح لأن الركائز الأساسية (3P + 1F) للتحول الرقمي هي: الأشخاص (People)، والعمليات (Process)، والمنتج (Product)، والتمويل (Funds)، وليست Platform.",
        difficulty: null,
      },
      {
        id: "f4-q18",
        number: 18,
        question:
          "According to the text, what is the prime factor for why a digital transformation strategy often fails?",
        type: "MCQ",
        options: [
          "Lack of funds",
          "Poor management and a lack of understanding of how DT works",
          "Choosing the wrong technology product",
          "Unclear government regulations",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالسبب الرئيسي لفشل استراتيجيات التحول الرقمي غالبًا هو ضعف الإدارة وسوء فهم كيفية عمل التحول الرقمي نفسه، وليس نقص التقنية وحدها.",
        difficulty: null,
      },
      {
        id: "f4-q19",
        number: 19,
        question:
          'In the "DRAG N DROP" methodology, what does the "A" stand for?',
        type: "MCQ",
        options: ["Analyze", "Apply", "Automate", "Approve"],
        correctAnswer: 1,
        explanation:
          "الخيار (B: Apply) هو الصحيح وفق منهجية DRAG N DROP الواردة في المنهج الدراسي.",
        difficulty: null,
      },
      {
        id: "f4-q20",
        number: 20,
        question:
          'In the SMAC model, what role does the "Analytics" component play in improving customer engagement?',
        type: "MCQ",
        options: [
          "It provides the infrastructure for real-time services.",
          "It allows customers to engage in transactions anywhere, anytime.",
          "It helps organizations gain a granular understanding of customer preferences from social and mobile behavior.",
          "It enables informal engagement with customers through social platforms.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ فمكوّن التحليلات (Analytics) في نموذج SMAC يساعد المؤسسات على فهم تفضيلات العملاء بدقة عبر تحليل سلوكهم على الشبكات الاجتماعية والهواتف.",
        difficulty: null,
      },
      {
        id: "f4-q21",
        number: 21,
        question:
          'What is the primary function of a "payment processor" in a Fintech transaction?',
        type: "MCQ",
        options: [
          "To issue credit cards to customers.",
          "To act as a mediator, moving transactions across banks, merchants, and payment networks.",
          "To provide the initial funding for a new business.",
          "To design the user interface for a mobile banking app.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح لأن معالج الدفع (Payment Processor) يعمل كوسيط تقني ينقل ويُتمم معاملات الدفع بين البنوك والتجار وشبكات البطاقات.",
        difficulty: null,
      },
      {
        id: "f4-q22",
        number: 22,
        question:
          'In the Waterfall model for project management, which phase directly follows "Implementation"?',
        type: "MCQ",
        options: [
          "Requirements Gathering",
          "Design",
          "Verification",
          "Deployment",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C: Verification) هو الصحيح؛ ففي نموذج الشلال (Waterfall) تتبع مرحلة التنفيذ (Implementation) مرحلة التحقق والاختبار (Verification) للتأكد من سلامة النظام قبل الإطلاق.",
        difficulty: null,
      },
      {
        id: "f4-q23",
        number: 23,
        question: 'What is a "digital growth hack"?',
        type: "MCQ",
        options: [
          "A sophisticated piece of software used to steal competitor data.",
          "A creative and fast way to harness online tools to create awareness, increase customer base, and boost sales.",
          "A method of slowing down a competitor's digital progress.",
          "The process of manually entering customer data into a digital system.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالنمو الرقمي السريع (Digital Growth Hack) يعني توظيف الأدوات الرقمية بطرق إبداعية وسريعة لرفع الوعي وتوسيع قاعدة العملاء وزيادة المبيعات.",
        difficulty: null,
      },
      {
        id: "f4-q24",
        number: 24,
        question:
          "What are the two main types of blockchain solutions mentioned in the text?",
        type: "MCQ",
        options: [
          "Commercial and Private",
          "Public and Private (or permission-less and permissioned)",
          "Digital and Analog",
          "Secure and Open",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالنوعان الرئيسيان لحلول البلوك تشين هما العامة (Public / Permission-less) والخاصة (Private / Permissioned).",
        difficulty: null,
      },
      {
        id: "f4-q25",
        number: 25,
        question: 'What does the "CIA" triad in cybersecurity stand for?',
        type: "MCQ",
        options: [
          "Central Intelligence Agency",
          "Confidentiality, Integrity, Availability",
          "Compliance, Intelligence, Automation",
          "Continuity, Integrity, Accountability",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح لأن مثلث أمن المعلومات (CIA Triad) يمثل الركائز الثلاث: السرية (Confidentiality)، والسلامة/النزاهة (Integrity)، والتوافر (Availability).",
        difficulty: null,
      },
      {
        id: "f4-q26",
        number: 26,
        question:
          "What is the purpose of a Security Information and Event Management (SIEM) solution?",
        type: "MCQ",
        options: [
          "To create backups of all company data.",
          "To provide a firewall against external threats.",
          "To analyze all activities across the organization's entire IT infrastructure.",
          "To encrypt sensitive files.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ فأنظمة SIEM تحلل جميع الأنشطة والسجلات عبر البنية التحتية لتقنية المعلومات بالكامل لتوفير تدقيق أمني شامل واكتشاف التهديدات.",
        difficulty: null,
      },
      {
        id: "f4-q27",
        number: 27,
        question:
          'According to the text, which of the following is an "internal risk" for DT projects?',
        type: "MCQ",
        options: [
          "Regulatory and red-tape constraints",
          "Slow responses in comparison to competitors",
          "Natural events and force majeure",
          "Low technical skills for the project",
        ],
        correctAnswer: 3,
        explanation:
          "الخيار (D) هو الصحيح لأن ضعف المهارات التقنية لفريق المشروع خطر داخلي (Internal risk)، بينما القيود التشريعية والمنافسة والكوارث الطبيعية مخاطر خارجية.",
        difficulty: null,
      },
      {
        id: "f4-q28",
        number: 28,
        question:
          'What is a common reason why DT initiatives fail, described as "missing the forest for the trees"?',
        type: "MCQ",
        options: [
          "Focusing on the overall strategy and ignoring the small details.",
          "Focusing on small details and losing sight of the larger strategic vision.",
          "Having too many trees in the office.",
          "Not having enough funding for the project.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فهذا التعبير يعني الانشغال المفرط بالتفاصيل الصغيرة (الأشجار) وفقدان الرؤية الاستراتيجية الشاملة للمشروع (الغابة).",
        difficulty: null,
      },
      {
        id: "f4-q29",
        number: 29,
        question:
          "What is the main framework used in the text to analyze Egypt's digital transformation?",
        type: "MCQ",
        options: [
          "PESTLE Analysis",
          "Balanced Scorecard",
          "SWOT Analysis (Strengths, Weaknesses, Opportunities, Threats)",
          "Six Sigma",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ إذ يعتمد النص صراحةً على أداة تحليل SWOT (نقاط القوة والضعف والفرص والتهديدات) لتقييم التحول الرقمي في مصر.",
        difficulty: null,
      },
      {
        id: "f4-q30",
        number: 30,
        question:
          "Which of the following is identified as a key challenge hindering digital transformation in Egypt?",
        type: "MCQ",
        options: [
          "An overabundance of skilled human resources.",
          "The absence of any cybersecurity threats.",
          "A strong cultural and digital literacy gap among many citizens.",
          "Complete satisfaction with the current level of digital services.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ حيث يشير النص إلى «الوضع الثقافي والتعليمي» وفجوة الوعي الرقمي لدى شريحة من المواطنين كأحد أبرز تحديات التحول الرقمي في مصر.",
        difficulty: null,
      },
      {
        id: "f4-q31",
        number: 31,
        question:
          "In the context of AI, what is the main difference between a reasoning problem and a planning problem?",
        type: "MCQ",
        options: [
          "Reasoning is for simple tasks, while planning is for complex tasks.",
          "Reasoning is about testing the satisfiability of a goal, while planning is about determining the methodology to achieve a goal.",
          "Reasoning uses logic, while planning uses algorithms.",
          "There is no difference; they are the same.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالاستدلال (Reasoning) يختبر قابلية تحقق الهدف وصحته، بينما التخطيط (Planning) يحدد المنهجية وتسلسل الخطوات لتحقيق الهدف.",
        difficulty: null,
      },
      {
        id: "f4-q32",
        number: 32,
        question:
          "What is the key difference between deterministic search and intelligent search in AI?",
        type: "MCQ",
        options: [
          "Deterministic search is faster than intelligent search.",
          "Intelligent search is non-deterministic, and the order of visiting elements depends on data sets.",
          "Deterministic search is used only in AI, while intelligent search is used in general computer science.",
          "There is no difference; they are synonyms.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالبحث الذكي في الذكاء الاصطناعي غير حتمي (Non-deterministic)، ويعتمد ترتيب زيارة العناصر في فضاء البحث على البيانات المتاحة.",
        difficulty: null,
      },
      {
        id: "f4-q33",
        number: 33,
        question:
          "According to the text, what is the ultimate aim of research in Logic Programming?",
        type: "MCQ",
        options: [
          "To replace all other programming languages.",
          "To extend the PROLOG compiler to handle spatio-temporal models and support parallel programming.",
          "To create a universal logic for all computer science problems.",
          "To make programming easier for non-technical users.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالهدف النهائي لأبحاث البرمجة المنطقية المذكور في النص هو تطوير مترجم PROLOG لدعم النماذج الزمانية المكانية (Spatio-temporal) والبرمجة المتوازية.",
        difficulty: null,
      },
      {
        id: "f4-q34",
        number: 34,
        question:
          "Which of the following is NOT one of the three main tools of Soft Computing mentioned in the text?",
        type: "MCQ",
        options: [
          "Fuzzy Logic",
          "Artificial Neural Nets",
          "Quantum Computing",
          "Genetic Algorithms",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C: Quantum Computing) هو الصحيح لأن الأدوات الثلاث الأساسية للحوسبة المرنة هي: المنطق الضبابي، والشبكات العصبية الاصطناعية، والخوارزميات الجينية.",
        difficulty: null,
      },
      {
        id: "f4-q35",
        number: 35,
        question: "How does a fuzzy set differ from a conventional set?",
        type: "MCQ",
        options: [
          "A fuzzy set only contains two elements.",
          "A fuzzy set includes all elements of the universal set with varying membership values between 0 and 1.",
          "A conventional set has no members.",
          "A fuzzy set cannot be used in logical operations.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالمجموعة الضبابية تضم جميع عناصر المجال بدرجات انتماء متدرجة بين 0 و1، بعكس المجموعة التقليدية التي تقتصر على 0 أو 1 فقط.",
        difficulty: null,
      },
      {
        id: "f4-q36",
        number: 36,
        question:
          "What are the three main components of an expert system?",
        type: "MCQ",
        options: [
          "Hardware, software, and users",
          "Database, network, and server",
          "Knowledge base, database, and inference engine",
          "Input, process, and output",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ فالنظام الخبير يتكون من ثلاثة مكونات رئيسية: قاعدة المعرفة (Knowledge base)، وقاعدة البيانات (Database)، ومحرك الاستدلال (Inference engine).",
        difficulty: null,
      },
      {
        id: "f4-q37",
        number: 37,
        question:
          "In a rule-based control system, what happens when the antecedent part of no rules exactly matches the plant response?",
        type: "MCQ",
        options: [
          "The system shuts down.",
          "The rules are automatically rewritten.",
          "Fuzzy logic is used to match the antecedent parts of rules partially/approximately.",
          "The system waits for a human operator to intervene.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ فعند عدم وجود تطابق تام مع شروط القواعد يُستخدم المنطق الضبابي لتحقيق مطابقة جزئية/تقريبية مع استجابة النظام الديناميكية.",
        difficulty: null,
      },
      {
        id: "f4-q38",
        number: 38,
        question:
          "What is the main concern regarding the workforce and AI, according to the text?",
        type: "MCQ",
        options: [
          "That AI will create too many new jobs too quickly.",
          "That the real challenge is for humans to find their passion with new responsibilities that require uniquely human abilities.",
          "That AI will only affect low-skilled labor.",
          "That governments are not creating enough AI jobs.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالنص يوضح أن التحدي الحقيقي ليس مجرد فقدان الوظائف، بل إيجاد البشر لشغفهم في أدوار ومسؤوليات جديدة تعتمد على قدرات إنسانية فريدة.",
        difficulty: null,
      },
      {
        id: "f4-q39",
        number: 39,
        question:
          "According to the text, what is a significant ethical risk if AI algorithms are not built to align with human goals?",
        type: "MCQ",
        options: [
          "They will become too slow to be useful.",
          "They might achieve a desired goal in a destructive or efficient way that harms society.",
          "They will stop functioning altogether.",
          "They will only be able to solve simple problems.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالخطر الأخلاقي أن ينفذ الذكاء الاصطناعي الهدف المطلوب بكفاءة عالية لكن بطريقة مدمرة تضر بالمجتمع إن لم يكن متوافقًا مع القيم الإنسانية.",
        difficulty: null,
      },
      {
        id: "f4-q40",
        number: 40,
        question:
          "How can AI dramatically improve healthcare, according to the text?",
        type: "MCQ",
        options: [
          "By replacing all doctors with robots.",
          "By reducing operating costs and enabling personalized treatment plans.",
          "By making all medical facilities paperless.",
          "By eliminating the need for health insurance.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالذكاء الاصطناعي يخفض التكاليف التشغيلية ويمكّن من تصميم خطط علاجية وبروتوكولات دوائية مخصصة لكل مريض.",
        difficulty: null,
      },
      {
        id: "f4-q41",
        number: 41,
        question: 'How do "sand batteries" store energy?',
        type: "MCQ",
        options: [
          "By converting sand into a chemical fuel.",
          "By heating sand using wind and solar energy and storing that heat for later use.",
          "By using sand as a component in lithium-ion batteries.",
          "By creating an electrical circuit within the sand.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فبطاريات الرمل تسخّن الرمل داخل خزان معزول باستخدام طاقة الرياح والشمس وتحتفظ بالحرارة لاستخدامها لاحقًا في التدفئة والطاقة.",
        difficulty: null,
      },
      {
        id: "f4-q42",
        number: 42,
        question:
          "What is the fundamental principle behind using sound to put out forest fires?",
        type: "MCQ",
        options: [
          "Sound waves can cool the surrounding air.",
          "Sound waves create a vacuum that sucks the oxygen away from the fire.",
          "Sound waves are pressure waves that can disrupt the air surrounding a fire, cutting off the oxygen supply.",
          "Loud sounds scare the fire away.",
        ],
        correctAnswer: 2,
        explanation:
          "الخيار (C) هو الصحيح؛ لأن الموجات الصوتية موجات ضغط تُحدث اضطرابًا في الهواء المحيط بالنار، مما يقطع إمداد الأكسجين عن الوقود ويُخمد الحريق.",
        difficulty: null,
      },
      {
        id: "f4-q43",
        number: 43,
        question:
          "What is the key innovation in the self-heating car battery that allows for 10-minute charging?",
        type: "MCQ",
        options: [
          "It uses a new type of lithium.",
          "It uses a thin nickel foil to create an electrical circuit that heats the battery rapidly to 60°C for 10 minutes.",
          "It charges wirelessly.",
          "It has a larger capacity than standard batteries.",
        ],
        correctAnswer: 1,
        explanation:
          "الخيار (B) هو الصحيح؛ فالابتكار يعتمد على رقاقة نيكل رقيقة (Thin nickel foil) تكوّن دائرة كهربائية تسخّن البطارية بسرعة فائقة لتمكين الشحن السريع خلال 10 دقائق.",
        difficulty: null,
      },
    ],
  });
})();
