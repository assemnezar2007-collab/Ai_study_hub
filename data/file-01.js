(function () {
  window.AIStudyHubData = window.AIStudyHubData || { files: [] };

  window.AIStudyHubData.files.push({
    id: "file-01",
    code: "ملف 01",
    title: "البيانات والمعلومات وإدارة المعرفة",
    subtitle: "نظم المعلومات · هرم DIK · قواعد البيانات والمعرفة",
    description:
      "نظم المعلومات، والفرق بين البيانات والمعلومات والمعرفة، وقواعد البيانات وقواعد المعرفة.",
    sourceLabel: "60 سؤال اختيار من متعدد",
    status: "ready",
    questions: [
      {
        id: "f1-q1",
        number: 1,
        question:
          "Which of the following is defined as a combination of people, hardware, software, communication devices, network, and data resources?",
        type: "MCQ",
        options: [
          "Relational schema",
          "Information system",
          "Excel spreadsheet",
          "Medical record",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Information system) لأن نظام المعلومات يُعرَّف بأنه منظومة متكاملة تجمع الأشخاص والأجهزة والبرامج ووسائل الاتصال والشبكات وموارد البيانات للعمل معًا. أما باقي الاختيارات فتمثل أجزاءً أو أدوات فرعية فقط مثل جدول Excel أو السجل الطبي.",
        difficulty: "Easy",
      },
      {
        id: "f1-q2",
        number: 2,
        question:
          "Un-interpreted items given to an analyst, such as signals processed by an imaging device, are classified as:",
        type: "MCQ",
        options: ["Information", "Knowledge", "Data", "Decision rules"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Data) لأن البيانات هي العناصر أو الحقائق والإشارات الخام قبل تفسيرها أو إعطائها معنى. أما Information وKnowledge فهما مرحلتان لاحقتان بعد التنظيم والتفسير وإضافة الخبرة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q3",
        number: 3,
        question:
          "A collection of data elements organized or interpreted to convey meaning to the user is called:",
        type: "MCQ",
        options: [
          "Raw data",
          "Information",
          "Experiential intuition",
          "System hardware",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Information)؛ فعندما تُنظَّم عناصر البيانات أو تُفسَّر لتوصيل معنى واضح ومفيد للمستخدم تتحول من بيانات خام (Raw data) إلى معلومات (Information).",
        difficulty: "Easy",
      },
      {
        id: "f1-q4",
        number: 4,
        question:
          "What combines information, experience, and insight to help individuals or organizations make decisions?",
        type: "MCQ",
        options: ["Raw signals", "Data fields", "Knowledge", "Paper files"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Knowledge) لأن المعرفة هي التي تدمج المعلومات مع الخبرة والفهم العميق (Insight) لتمكين الأفراد والمؤسسات من اتخاذ قرارات سليمة، بعكس الإشارات الخام أو حقول البيانات المجردة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q5",
        number: 5,
        question:
          "According to the lecture materials, an example of raw data includes:",
        type: "MCQ",
        options: [
          "A prescribed medication plan",
          "A doctor's final diagnosis",
          "A patient's age or phone number",
          "An expert clinical decision",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (A patient's age or phone number) لأن عمر المريض أو رقم هاتفه حقائق أساسية منفردة غير مفسرة، لذا تُصنف كبيانات خام (Data)، بينما خطة العلاج والتشخيص والقرار السريري تمثل معرفة وقرارات.",
        difficulty: "Easy",
      },
      {
        id: "f1-q6",
        number: 6,
        question:
          "A smartphone music playlist is presented in the slides as an everyday example of a:",
        type: "MCQ",
        options: [
          "Hardware device",
          "Database",
          "Knowledge base",
          "Paper file system",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Database)؛ فقائمة الأغاني على الهاتف تجمع بيانات منظمة ومترابطة (مثل اسم الأغنية والفنان والمدة) يمكن البحث فيها واسترجاعها، وليست قاعدة معرفة لحل المشكلات ولا جهازًا ماديًا.",
        difficulty: "Easy",
      },
      {
        id: "f1-q7",
        number: 7,
        question:
          "Which of the following is an explicit example of information provided in the lecture?",
        type: "MCQ",
        options: [
          "A medical record",
          "Raw signals from an imaging device",
          "A doctor's decision to prescribe medication",
          "Patient phone number in basic form",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (A medical record) لأن السجل الطبي ينظم بيانات المريض في صورة مفهومة ذات معنى (Information). أما الإشارات الخام ورقم الهاتف فبيانات (Data)، وقرار الطبيب يمثل معرفة (Knowledge).",
        difficulty: "Easy",
      },
      {
        id: "f1-q8",
        number: 8,
        question:
          "A photo gallery on a social networking platform like Facebook functions as a:",
        type: "MCQ",
        options: [
          "Knowledge base",
          "Database",
          "Paper file",
          "Signal processor",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Database) لأن معرض الصور على فيسبوك يخزن مجموعة منظمة من العناصر الرقمية ويمكن تصنيفها واسترجاعها بسهولة، وهو مثال يومي مباشر على قواعد البيانات في المحاضرة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q9",
        number: 9,
        question: "In a database table, columns are also referred to as:",
        type: "MCQ",
        options: [
          "Records",
          "Rows",
          "Attributes or fields",
          "Logically unrelated objects",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Attributes or fields)؛ ففي جداول قواعد البيانات تمثل الأعمدة الخصائص أو الحقول (مثل الاسم والعمر)، بينما تمثل الصفوف (Rows) السجلات (Records).",
        difficulty: "Easy",
      },
      {
        id: "f1-q10",
        number: 10,
        question: "In a database table, rows represent:",
        type: "MCQ",
        options: ["Attributes", "Fields", "Records", "Schemas"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Records) لأن كل صف في الجدول يمثل سجلًا واحدًا يضم القيم الخاصة بكيان أو شخص معين، بينما Attributes وFields تشيران للأعمدة وSchema تصف بنية الجدول الكلية.",
        difficulty: "Easy",
      },
      {
        id: "f1-q11",
        number: 11,
        question:
          "What is defined as a shared collection of logically related data designed to meet organizational information needs?",
        type: "MCQ",
        options: [
          "File drawer",
          "Database",
          "Unstructured signal",
          "Imaging sensor",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Database)؛ فهذا هو التعريف القياسي لقاعدة البيانات: مجموعة مشتركة من البيانات المترابطة منطقيًا والمصممة لتلبية احتياجات المعلومات في المؤسسة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q12",
        number: 12,
        question:
          "A system that stores information as answers to questions or solutions to problems is known as a:",
        type: "MCQ",
        options: [
          "Spreadsheet",
          "Paper file",
          "Knowledge base",
          "Hardware network",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Knowledge base) لأن قاعدة المعرفة هي النظام المخصص لتخزين الإجابات عن الأسئلة المتكررة والحلول الجاهزة للمشكلات للرجوع إليها وإعادة استخدامها.",
        difficulty: "Easy",
      },
      {
        id: "f1-q13",
        number: 13,
        question:
          "The process of collecting and organizing information into a useful knowledge base is called:",
        type: "MCQ",
        options: [
          "Data processing",
          "Knowledge management",
          "File duplication",
          "Signal interpretation",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Knowledge management)؛ فإدارة المعرفة هي العملية المنهجية لجمع المعلومات والخبرات وتنظيمها داخل قاعدة معرفة مفيدة يسهل البحث فيها والاستفادة منها.",
        difficulty: "Easy",
      },
      {
        id: "f1-q14",
        number: 14,
        question:
          "Which of the following stores complex structured and unstructured information such as decisions and answers?",
        type: "MCQ",
        options: ["Database", "Paper file", "Knowledge base", "Excel row"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Knowledge base)؛ فعلى عكس قاعدة البيانات التقليدية التي تركز على الحقائق الأساسية المنظمة، تخزن قاعدة المعرفة معلومات معقدة منظمة وغير منظمة مثل القرارات والحلول والإجابات.",
        difficulty: "Easy",
      },
      {
        id: "f1-q15",
        number: 15,
        question:
          "What basic tasks does an information system perform on data and information?",
        type: "MCQ",
        options: [
          "Storage, retrieval, and transformation",
          "Manual printing only",
          "Hardware manufacturing",
          "Erasing legacy records",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي (Storage, retrieval, and transformation) لأن الوظائف الجوهرية لأي نظام معلومات هي تخزين البيانات واسترجاعها عند الحاجة وتحويلها/معالجتها إلى معلومات مفيدة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q16",
        number: 16,
        question:
          "Patient symptoms like fever or cough in their basic representation are examples of:",
        type: "MCQ",
        options: ["Knowledge", "Decisions", "Data", "Expert insights"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Data) لأن الأعراض الأولية مثل الحمى أو السعال في صورتها الأساسية قبل التحليل والتشخيص تعد حقائق خام (Data)، ولا تصبح معرفة إلا بعد الربط والخبرة الطبية.",
        difficulty: "Easy",
      },
      {
        id: "f1-q17",
        number: 17,
        question:
          "A doctor's choice to prescribe a specific medication to a patient represents:",
        type: "MCQ",
        options: [
          "Uninterpreted data",
          "Knowledge",
          "Raw signal",
          "Hardware storage",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Knowledge) لأن اختيار الطبيب لدواء معين هو قرار عملي ناتج عن دمج المعلومات الطبية مع الخبرة والحدس الإكلينيكي، وهذا هو جوهر المعرفة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q18",
        number: 18,
        question:
          "What was the earliest method mentioned in the lecture for storing organizational data?",
        type: "MCQ",
        options: [
          "Relational databases",
          "Excel sheets",
          "Papers and files",
          "Knowledge management systems",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Papers and files) لأن المحاضرة توضح أن حفظ البيانات بدأ تاريخيًا بالأوراق والملفات التقليدية قبل التطور إلى جداول Excel ثم قواعد البيانات ثم نظم إدارة المعرفة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q19",
        number: 19,
        question:
          "Which level of the DIK hierarchy has the lowest acquisition cost according to the lecture?",
        type: "MCQ",
        options: ["Knowledge", "Information", "Data", "Decision rules"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Data) لأن الحصول على البيانات الخام هو الأقل تكلفة مقارنةً بالمعلومات والمعرفة؛ إذ إن المعرفة تتطلب معالجة وتحليلًا وخبرة، فتكون الأعلى تكلفة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q20",
        number: 20,
        question:
          "Which level of the hierarchy typically exists in the largest overall quantity?",
        type: "MCQ",
        options: ["Knowledge", "Decisions", "Data", "Answers"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Data) لأن قاعدة الهرم (Data) هي الأوسع حجمًا وكمية؛ إذ يتم جمع كميات ضخمة من البيانات الخام ثم تصفيتها إلى معلومات أقل ثم استخلاص معرفة أقل حجمًا وأعلى قيمة.",
        difficulty: "Easy",
      },
      {
        id: "f1-q21",
        number: 21,
        question:
          "What is the correct sequence in the transformation model shown in the lecture slides?",
        type: "MCQ",
        options: [
          "Data → Knowledge → Information → Experience",
          "Information → Data → Processing → Knowledge",
          "Data → Processing → Information → Experience & Intuition → Knowledge",
          "Experience → Processing → Data → Information",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي الخيار (C) لأن التحول يبدأ بالبيانات (Data)، ثم تمر بالمعالجة (Processing) لتنتج معلومات (Information)، وبعد دمجها مع الخبرة والحدس (Experience & Intuition) تتكون المعرفة (Knowledge).",
        difficulty: "Moderate",
      },
      {
        id: "f1-q22",
        number: 22,
        question:
          "A major drawback of storing organizational data in physical paper files was:",
        type: "MCQ",
        options: [
          "High speed of retrieval",
          "Losing papers and needing to change data in multiple places",
          "High acquisition costs of basic signals",
          "Automatic global synchronization",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الملفات الورقية معرضة للضياع والتلف، كما أن تكرار البيانات في أكثر من ملف يضطر الموظف لتعديلها في عدة أماكن مما يسبب أخطاء وتضاربًا.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q23",
        number: 23,
        question:
          "Moving from paper files to Excel sheets failed to eliminate which major problem?",
        type: "MCQ",
        options: [
          "The necessity to update data manually in multiple places",
          "The ability to create columns",
          "Storing rows of information",
          "Digital screen displays",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A)؛ فرغم أن Excel رقمي وسهل التنظيم، فإنه لا يمنع تكرار نفس البيانات عبر ملفات وأوراق متعددة، مما يُبقي مشكلة التعديل اليدوي في عدة أماكن قائمة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q24",
        number: 24,
        question:
          "How does the quantity of information compare to the quantity of knowledge in an organization?",
        type: "MCQ",
        options: [
          "Amount of knowledge is larger than information",
          "Amount of information is larger than knowledge",
          "Quantities of knowledge and data are identical",
          "Knowledge has the highest total volume",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن هرم DIK يضيق كلما صعدنا للأعلى؛ فحجم البيانات أكبر من المعلومات، وحجم المعلومات أكبر من المعرفة لأن المعرفة خلاصة مركّزة ومستخلصة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q25",
        number: 25,
        question:
          "How do acquisition costs compare across data, information, and knowledge?",
        type: "MCQ",
        options: [
          "Lowest for knowledge, highest for data",
          "Equal across all three levels",
          "Lowest for data, highest for knowledge",
          "Highest for information, lowest for knowledge",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي الخيار (C)؛ فتكلفة الاكتساب تتصاعد تدريجيًا من الأسفل للأعلى: الأدنى للبيانات الخام (Data)، تليها المعلومات، والأعلى للمعرفة (Knowledge) لما تتطلبه من تحليل وخبرة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q26",
        number: 26,
        question:
          "Why would a medical clinic deploy a knowledge-based system to handle patient inquiries?",
        type: "MCQ",
        options: [
          "To replace databases with paper files",
          "To automate repetitive questions and save the doctor's time",
          "To increase the acquisition cost of raw data",
          "To prevent patients from accessing medical records",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن النظام القائم على المعرفة يتولى الرد الآلي على استفسارات المرضى المتكررة، مما يوفر وقت الطبيب للتركيز على التشخيص والحالات المعقدة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q27",
        number: 27,
        question:
          "What fundamentally distinguishes a basic database from a knowledge base?",
        type: "MCQ",
        options: [
          "Databases store basic facts, while knowledge bases store complex decisions and answers",
          "Databases store only expert insights, while knowledge bases store age and phone numbers",
          "Databases cannot contain tables, whereas knowledge bases contain only rows",
          "Databases are manual paper systems, whereas knowledge bases are Excel sheets",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A)؛ فالفرق الجوهري أن قاعدة البيانات تخزن حقائق أساسية (مثل العمر والهاتف)، بينما قاعدة المعرفة تخزن حلولًا وإجابات وقرارات معقدة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q28",
        number: 28,
        question:
          "Rapid search, retrieval, and reuse of solutions are key features of a:",
        type: "MCQ",
        options: [
          "Paper filing cabinet",
          "Legacy Excel sheet",
          "Knowledge base",
          "Hardware communication cable",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Knowledge base) لأن من أبرز مزايا قاعدة المعرفة البحث السريع عن الحلول المخزنة واسترجاعها وإعادة استخدامها بكفاءة عند تكرار المشكلات.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q29",
        number: 29,
        question:
          "A medical flow sheet summarizing patient vital signs over time represents:",
        type: "MCQ",
        options: [
          "Uninterpreted data signals",
          "Organized information conveying meaning",
          "Human intuition",
          "Legacy paper loss",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن تجميع العلامات الحيوية للمريض وتلخيصها عبر الزمن يعطي سياقًا واتجاهًا مفهومًا للطبيب، وبذلك تتحول الأرقام الخام إلى معلومات منظمة ذات معنى (Information).",
        difficulty: "Moderate",
      },
      {
        id: "f1-q30",
        number: 30,
        question:
          "In an information system context, network and communication devices function as:",
        type: "MCQ",
        options: [
          "Un-interpreted data items",
          "System components that process and transmit data and information",
          "Experiential decision rules",
          "Knowledge acquisition steps",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الشبكات وأجهزة الاتصال تُعد من المكونات الأساسية لنظام المعلومات المسؤولة عن ربط الأجزاء ونقل البيانات والمعلومات وتبادلها.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q31",
        number: 31,
        question:
          "If an organization updates an employee address in an Excel sheet, what structural weakness arises?",
        type: "MCQ",
        options: [
          "The file converts automatically into a knowledge base",
          "Updating requires manual changes across multiple places/sheets",
          "Acquisition cost drops to zero instantly",
          "Data volume becomes smaller than knowledge volume",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن بيانات الموظف قد تكون مكررة في عدة أوراق أو ملفات Excel منفصلة، وبالتالي يتطلب تعديل العنوان تحديثًا يدويًا في كل موضع على حدة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q32",
        number: 32,
        question:
          "The hierarchy pyramid in the lecture places which item at the base/bottom layer?",
        type: "MCQ",
        options: ["Knowledge", "Information", "Data", "Decisions"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Data) لأن قاعدة هرم DIK تبدأ بالبيانات (Data) لكونها الأكبر حجمًا والأقل تكلفة، ثم تعلوها Information ثم Knowledge في القمة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q33",
        number: 33,
        question:
          "The top layer of the DIK pyramid model shown in the lecture corresponds to:",
        type: "MCQ",
        options: ["Data", "Information", "Knowledge", "Databases"],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي (Knowledge) لأن المعرفة تقع في قمة هرم DIK بوصفها المستوى الأعلى قيمة وتكلفة والأقل حجمًا بعد المعالجة والخبرة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q34",
        number: 34,
        question:
          "Which of the following best describes 'signals processed by an imaging device' prior to interpretation?",
        type: "MCQ",
        options: ["Knowledge", "Data", "Information", "Decision"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Data)؛ فطالما أن الإشارات لم تُفسَّر بعد ولم تتحول إلى تقرير أو معنى طبي واضح، فإنها تبقى في مستوى البيانات الخام (Data).",
        difficulty: "Moderate",
      },
      {
        id: "f1-q35",
        number: 35,
        question:
          "When raw patient symptoms are processed alongside medical records and clinical intuition, the resulting output is:",
        type: "MCQ",
        options: [
          "Raw signals",
          "Uninterpreted facts",
          "Clinical knowledge / medical decision",
          "Paper file storage",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي الخيار (C) لأن دمج البيانات والأعراض مع المعلومات المنظمة (السجل الطبي) والحدس والخبرة السريرية ينتج معرفة طبية وقرارًا علاجيًا.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q36",
        number: 36,
        question:
          "Why is a database described as a 'shared' collection of logically related data?",
        type: "MCQ",
        options: [
          "It can only be accessed by one paper folder at a time",
          "It is designed as a collective resource to meet the information needs of an organization",
          "It eliminates all software components",
          "It contains only unstructured answers to FAQs",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن كلمة (Shared) تعني أن قاعدة البيانات مورد مشترك تستفيد منه الإدارات والمستخدمون المختلفون داخل المؤسسة بدلًا من عزل البيانات في ملفات منفردة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q37",
        number: 37,
        question:
          "Repeating answers to frequent patient questions reduces medical quality primarily because:",
        type: "MCQ",
        options: [
          "It wastes the doctor's time and reduces medical efficiency",
          "It increases the number of database tables",
          "It converts knowledge back into raw data",
          "It lowers the cost of data acquisition",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A)؛ فانشغال الطبيب بتكرار نفس الإجابات الروتينية يستهلك وقته وجهده ويقلل الكفاءة الطبية والوقت المخصص للحالات الدقيقة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q38",
        number: 38,
        question:
          "What role does 'experience & intuition' play in the lecture's processing model?",
        type: "MCQ",
        options: [
          "It turns raw signals directly into Excel sheets",
          "It bridges information into actionable knowledge",
          "It replaces database rows with columns",
          "It reduces the acquisition cost of hardware",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الخبرة والحدس يمثلان الجسر الذي يحوّل المعلومات المجردة (Information) إلى معرفة عملية قابلة لتوجيه القرارات (Actionable Knowledge).",
        difficulty: "Moderate",
      },
      {
        id: "f1-q39",
        number: 39,
        question:
          "Medications prescribed and complex treatment decisions are stored in a:",
        type: "MCQ",
        options: [
          "Simple database field",
          "Knowledge base",
          "Legacy paper drawer",
          "Signal imaging device",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Knowledge base) لأن المحاضرة تميّز بين الحقائق البسيطة (في قاعدة البيانات) والقرارات العلاجية والوصفات المعقدة التي تُحفظ ضمن قاعدة المعرفة.",
        difficulty: "Moderate",
      },
      {
        id: "f1-q40",
        number: 40,
        question:
          "An age value of '45' sitting isolated in a system without context is an example of:",
        type: "MCQ",
        options: ["Information", "Data", "Knowledge", "Decision support"],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي (Data) لأن الرقم 45 بمفرده دون ربطه بسياق أو تفسير لا ينقل معلومة مكتملة، بل يعد قيمة خام (Data).",
        difficulty: "Moderate",
      },
      {
        id: "f1-q41",
        number: 41,
        question:
          "Contrast the inverse relationship between volume and acquisition cost across the DIK framework:",
        type: "MCQ",
        options: [
          "Data has the highest volume and highest acquisition cost",
          "Knowledge has the smallest volume but the highest acquisition cost",
          "Information has the largest volume and lowest acquisition cost",
          "Knowledge has the largest volume and lowest acquisition cost",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B)؛ فالعلاقة عكسية بين الحجم وتكلفة الاكتساب في هرم DIK: البيانات هي الأكبر حجمًا والأقل تكلفة، بينما المعرفة هي الأصغر حجمًا ولكنها الأعلى تكلفة.",
        difficulty: "Hard",
      },
      {
        id: "f1-q42",
        number: 42,
        question:
          "A hospital wishes to transition from a traditional relational database to a knowledge-based system. Which shift in storage capability reflects this upgrade?",
        type: "MCQ",
        options: [
          "From storing complex decisions to storing standalone facts like age and phone number",
          "From storing basic facts (age, symptoms) to storing complex structured/unstructured solutions and decisions",
          "From digital tables to manual paper filing cabinets",
          "From shared network storage to single-user Excel sheets",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الترقية إلى نظام قائم على المعرفة تعني الانتقال من مجرد حفظ الحقائق الأساسية (العمر، الأعراض) إلى تخزين حلول وقرارات معقدة منظمة وغير منظمة.",
        difficulty: "Hard",
      },
      {
        id: "f1-q43",
        number: 43,
        question:
          "Which scenario demonstrates the complete progression from Data to Information to Knowledge?",
        type: "MCQ",
        options: [
          "Patient chest X-ray signals → Organized diagnostic report → Doctor prescribing targeted therapy based on experience",
          "Doctor's prescription → Patient phone number → Imaging device signals",
          "Database schema → Excel column → Paper file loss",
          "Knowledge base query → Raw symptom → Uninterpreted signal",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A) لأنه يعرض التدرج الكامل بالترتيب الصحيح: إشارات الأشعة الخام (Data) ← تقرير تشخيصي منظم (Information) ← قرار الطبيب بوصف علاج محدد بناءً على الخبرة (Knowledge).",
        difficulty: "Hard",
      },
      {
        id: "f1-q44",
        number: 44,
        question:
          "An analyst argues that 'Excel spreadsheets provide the same organizational benefits as relational databases.' Based on Lecture 1, why is this statement incorrect?",
        type: "MCQ",
        options: [
          "Excel spreadsheets eliminate manual update errors across multiple locations",
          "Databases provide a shared collection of logically related data, avoiding manual multi-place update issues inherent in spreadsheets",
          "Spreadsheets store complex decision rules while databases only store paper files",
          "Databases have higher data loss risks than paper files",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن قواعد البيانات العلائقية تقدم مستودعًا مشتركًا ومترابطًا منطقيًا يمنع التكرار ويحُل مشكلة التعديل اليدوي في عدة مواضع، وهي نقطة الضعف الأساسية في جداول Excel.",
        difficulty: "Hard",
      },
      {
        id: "f1-q45",
        number: 45,
        question:
          "Evaluate the primary operational benefit of implementing a Knowledge Management process in an enterprise:",
        type: "MCQ",
        options: [
          "It increases the sheer volume of uninterpreted raw data collected",
          "It transforms collected information into a structured knowledge base for rapid search, retrieval, and reuse",
          "It forces staff to use legacy paper filing drawers",
          "It reduces system hardware components to zero",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الفائدة التشغيلية الجوهرية لإدارة المعرفة هي تنظيم المعلومات والخبرات داخل قاعدة معرفة منظمة تتيح البحث السريع والاسترجاع وإعادة استخدام الحلول.",
        difficulty: "Hard",
      },
      {
        id: "f1-q46",
        number: 46,
        question:
          "If a clinic's automated system evaluates incoming patient symptoms against historical cases and suggests a preliminary treatment plan, the system operates as a:",
        type: "MCQ",
        options: [
          "Legacy paper file",
          "Basic database storing demographic facts",
          "Knowledge-based system automating decision-oriented tasks",
          "Hardware network device",
        ],
        correctAnswer: 2,
        explanation:
          "الإجابة الصحيحة هي الخيار (C) لأن النظام لا يكتفي بحفظ بيانات ديموغرافية، بل يقارن الأعراض بحالات سابقة ويقترح خطة علاجية مبدئية، أي يؤدي مهام دعم القرار باستخدام المعرفة.",
        difficulty: "Hard",
      },
      {
        id: "f1-q47",
        number: 47,
        question:
          "Why is knowledge acquisition described as having the highest cost relative to data and information?",
        type: "MCQ",
        options: [
          "Knowledge requires incorporating experience, intuition, and contextual insight beyond simple collection",
          "Hardware cables for knowledge cost more than software for data",
          "Raw signals require more manual paper storage than clinical decisions",
          "Data cannot be stored digitally",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A) لأن بناء المعرفة يتجاوز مجرد جمع الأرقام أو تنظيمها، إذ يتطلب استثمارًا في الخبرة البشرية والحدس والفهم العميق للسياق والتحليل.",
        difficulty: "Hard",
      },
      {
        id: "f1-q48",
        number: 48,
        question:
          "A database administrator defines fields for Patient_ID, Age, and Phone. These fields store:",
        type: "MCQ",
        options: [
          "Complex unstructured medical decisions",
          "Facts in their basic form (Data) within table attributes",
          "Experiential insights",
          "Knowledge base solutions",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الحقول Patient_ID وAge وPhone هي أعمدة/خصائص (Attributes) داخل جدول قاعدة بيانات وتخزن حقائق أساسية أولية (Data).",
        difficulty: "Hard",
      },
      {
        id: "f1-q49",
        number: 49,
        question:
          "Which statement accurately reflects the structural organization of a relational database as described in the lecture?",
        type: "MCQ",
        options: [
          "Databases consist of unstructured answers without tables or attributes",
          "Databases contain tables structured into columns (attributes/fields) and rows (records)",
          "Databases contain only hardware communication devices",
          "Databases store only doctor decisions without underlying facts",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن قاعدة البيانات العلائقية تنظم البيانات في جداول مكوّنة من أعمدة تسمى (Attributes/Fields) وصفوف تسمى (Records).",
        difficulty: "Hard",
      },
      {
        id: "f1-q50",
        number: 50,
        question:
          "In the medical clinic case study, replacing the doctor for repetitive FAQ tasks primarily improves overall care quality by:",
        type: "MCQ",
        options: [
          "Eliminating the need for medication decisions",
          "Freeing up the doctor's time from repetitive inquiries so they can focus on complex medical tasks",
          "Forcing patients to read raw signal data directly",
          "Converting medical records into uninterpreted numbers",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الهدف ليس الاستغناء عن الطبيب، بل تحرير وقته من الأسئلة المتكررة ليتفرغ للحالات والمهام الطبية المعقدة مما يرفع جودة الرعاية.",
        difficulty: "Hard",
      },
      {
        id: "f1-q51",
        number: 51,
        question:
          "Which of the following best summarizes the ultimate goal of an Information System according to Lecture 1?",
        type: "MCQ",
        options: [
          "To maximize paper storage in archives",
          "To process data and information through storage, retrieval, and transformation to support organizational needs",
          "To eliminate software and hardware reliance",
          "To keep data isolated in un-queried spreadsheets",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الغاية الأساسية لنظام المعلومات هي معالجة البيانات والمعلومات عبر التخزين والاسترجاع والتحويل لخدمة أهداف المؤسسة واتخاذ القرار.",
        difficulty: "Hard",
      },
      {
        id: "f1-q52",
        number: 52,
        question:
          "How does a medical record differ from raw imaging signals?",
        type: "MCQ",
        options: [
          "A medical record is un-interpreted signal data, whereas imaging signals convey structured patient history",
          "A medical record is organized/interpreted data conveying meaning, whereas raw signals are un-interpreted items",
          "A medical record is a hardware component, whereas raw signals are knowledge bases",
          "Both represent identical knowledge levels",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B)؛ فالسجل الطبي بيانات منظمة ومفسرة تحمل معنى واضحًا (Information)، بينما إشارات جهاز التصوير قبل التفسير عناصر خام (Data).",
        difficulty: "Hard",
      },
      {
        id: "f1-q53",
        number: 53,
        question:
          "What weakness occurs if an organization relies solely on data acquisition without investing in processing and experience?",
        type: "MCQ",
        options: [
          "It accumulates high-volume, low-cost raw data without deriving high-value actionable knowledge",
          "Its knowledge acquisition cost drops to zero while decision quality peaks",
          "The database automatically converts into a doctor",
          "Paper files replace digital systems",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A) لأن الاكتفاء بجمع البيانات الخام يراكم كميات ضخمة منخفضة القيمة، دون تحويلها عبر المعالجة والخبرة إلى معرفة عالية القيمة تدعم القرارات.",
        difficulty: "Hard",
      },
      {
        id: "f1-q54",
        number: 54,
        question:
          "In the context of database evolution, what major problem was directly solved when transitioning from paper files to digital databases?",
        type: "MCQ",
        options: [
          "Need for human doctors",
          "Vulnerability to physical paper loss and lack of logical shared data descriptions",
          "High volume of knowledge compared to data",
          "Absolute elimination of all hardware components",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B) لأن الانتقال من الأوراق إلى قواعد البيانات الرقمية عالج مخاطر ضياع الأوراق ووفّر بنية منطقية مشتركة ومنظمة لوصف البيانات ومشاركتها.",
        difficulty: "Hard",
      },
      {
        id: "f1-q55",
        number: 55,
        question:
          "Which of the following choices correctly matches the concept to its real-life example given in the lecture?",
        type: "MCQ",
        options: [
          "Database → Photo gallery on Facebook; Knowledge base → Solutions & clinical decisions",
          "Database → Doctor's intuition; Knowledge base → Smartphone playlist",
          "Data → Medical record; Information → Raw sensor signal",
          "Knowledge → Patient age number; Data → Prescribed therapy plan",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A) لأنه يطابق بدقة أمثلة المحاضرة: معرض صور فيسبوك مثال على قاعدة البيانات، والحلول والقرارات السريرية مثال على قاعدة المعرفة، بينما بقية الاختيارات عكست المفاهيم.",
        difficulty: "Hard",
      },
      {
        id: "f1-q56",
        number: 56,
        question:
          "In the DIK hierarchy, why is the overall volume of data larger than the volume of knowledge?",
        type: "MCQ",
        options: [
          "Many raw facts and signals are filtered, interpreted, and synthesized into fewer distilled insights and decisions",
          "Knowledge requires more physical space in paper filing drawers",
          "Data contains complex solutions to problems",
          "Databases do not permit filtering of records",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A) لأن كمية كبيرة من الحقائق والإشارات الخام تمر بعمليات تصفية وتفسير ودمج للوصول في النهاية إلى عدد أقل وأكثر تركيزًا من الاستنتاجات والقرارات (المعرفة).",
        difficulty: "Hard",
      },
      {
        id: "f1-q57",
        number: 57,
        question:
          "Which component is EXPLICITLY listed as part of an information system definition in Lecture 1?",
        type: "MCQ",
        options: [
          "Hardware, software, people, network, communication devices, and data resources",
          "Paper filing drawers and manual folder stamps",
          "Standalone unlinked Excel macros",
          "Doctor intuition without data resources",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A) لأنه يضم المكونات الستة المذكورة حرفيًا في تعريف نظام المعلومات بالمحاضرة الأولى: الأجهزة، البرمجيات، الأشخاص، الشبكة، أجهزة الاتصال، وموارد البيانات.",
        difficulty: "Hard",
      },
      {
        id: "f1-q58",
        number: 58,
        question:
          "What characterizes the information stored in a knowledge base compared to a basic database?",
        type: "MCQ",
        options: [
          "Basic databases store unstructured video, whereas knowledge bases store only single numbers",
          "Knowledge bases store complex structured and unstructured information such as solutions, answers, and decision rules",
          "Knowledge bases cannot be searched or reused",
          "Structured data requires manual paper updating across clinic files",
        ],
        correctAnswer: 1,
        explanation:
          "الإجابة الصحيحة هي الخيار (B)؛ فقاعدة المعرفة تتميز بقدرتها على حفظ معلومات معقدة (منظمة وغير منظمة) تشمل الحلول والإجابات وقواعد اتخاذ القرار، بخلاف قواعد البيانات الأساسية.",
        difficulty: "Hard",
      },
      {
        id: "f1-q59",
        number: 59,
        question:
          "What operational gap exists when an organization has large databases but no Knowledge Management?",
        type: "MCQ",
        options: [
          "It holds basic factual data but lacks a systematically organized repository of reusable solutions and answers",
          "Its data acquisition cost becomes higher than knowledge acquisition cost",
          "Its database tables automatically convert into Excel sheets",
          "All patient phone numbers are lost",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A)؛ فامتلاك قواعد بيانات ضخمة يضمن توفر الحقائق الأساسية فقط، لكنه لا يغني عن إدارة المعرفة التي تنظم الحلول والخبرات في مستودع قابل لإعادة الاستخدام.",
        difficulty: "Hard",
      },
      {
        id: "f1-q60",
        number: 60,
        question:
          "Which overarching takeaway best encapsulates Lecture 1 on Data, Information, and Knowledge Management?",
        type: "MCQ",
        options: [
          "Digital transformation evolves basic raw data through structured databases into actionable knowledge bases to optimize decision-making and automated processes",
          "Storing data in paper files is superior to relational databases due to zero acquisition cost",
          "Knowledge is easier and cheaper to acquire than raw data signals",
          "Databases and knowledge bases serve identical, non-overlapping storage functions for raw numbers",
        ],
        correctAnswer: 0,
        explanation:
          "الإجابة الصحيحة هي الخيار (A) لأنها تلخص الرسالة الشاملة للمحاضرة: التحول الرقمي يرتقي بالبيانات الخام عبر قواعد البيانات المنظمة إلى قواعد معرفة عملية تُحسّن اتخاذ القرار وتدعم الأتمتة.",
        difficulty: "Hard",
      },
    ],
  });
})();
