// Dental Tools Hub - Tooth Numbering Chart Javascript (Bilingual Version)

(function() {
    // 1. Bilingual Teeth Datasets
    const permanentTeeth = {
        upper: [
            {
                fdi: 18, universal: "1",
                en: { name: "Maxillary Right Third Molar", quad: "Maxillary Right (Quadrant 1)", class: "Molar", func: "Grinding and crushing food", eruption: "17 - 21 years", roots: "3 roots", desc: "Commonly referred to as a wisdom tooth. Frequently impacted or congenitally missing." },
                ar: { name: "الرحى الثالثة العلوية اليمنى (ضرس العقل)", quad: "العلوي الأيمن (الربع الأول)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "17 - 21 سنة", roots: "3 جذور", desc: "يسمى عادة بضرس العقل. نسبة انطماره أو غيابه الخلقي مرتفعة جداً." }
            },
            {
                fdi: 17, universal: "2",
                en: { name: "Maxillary Right Second Molar", quad: "Maxillary Right (Quadrant 1)", class: "Molar", func: "Grinding and crushing food", eruption: "12 - 13 years", roots: "3 roots", desc: "Aids the first molar in grinding food. Has three prominent roots." },
                ar: { name: "الرحى الثانية العلوية اليمنى", quad: "العلوي الأيمن (الربع الأول)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "12 - 13 سنة", roots: "3 جذور", desc: "تساعد الضرس الأول في طحن الطعام. تمتلك ثلاثة جذور بارزة." }
            },
            {
                fdi: 16, universal: "3",
                en: { name: "Maxillary Right First Molar", quad: "Maxillary Right (Quadrant 1)", class: "Molar", func: "Grinding and crushing food", eruption: "6 - 7 years", roots: "3 roots", desc: "Often called the 6-year molar. Largest tooth in the maxillary arch. Features the cusp of Carabelli on the mesiolingual cusp." },
                ar: { name: "الرحى الأولى العلوية اليمنى", quad: "العلوي الأيمن (الربع الأول)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "6 - 7 سنوات", roots: "3 جذور", desc: "تسمى ضرس الست سنوات. أكبر أسنان الفك العلوي حجماً وتتميز بوجود حدبة كارابيلي." }
            },
            {
                fdi: 15, universal: "4",
                en: { name: "Maxillary Right Second Premolar", quad: "Maxillary Right (Quadrant 1)", class: "Premolar", func: "Tearing and grinding food", eruption: "10 - 12 years", roots: "1 root", desc: "Slightly smaller than the first premolar. Typically has a single canal and root." },
                ar: { name: "الضاحكة الثانية العلوية اليمنى", quad: "العلوي الأيمن (الربع الأول)", class: "ضاحكة / ضرس صغير", func: "تمزيق وطحن الطعام", eruption: "10 - 12 سنة", roots: "جذر واحد", desc: "أصغر قليلاً من الضاحكة الأولى. تحتوي عادة على قناة جذرية واحدة وجذر واحد." }
            },
            {
                fdi: 14, universal: "5",
                en: { name: "Maxillary Right First Premolar", quad: "Maxillary Right (Quadrant 1)", class: "Premolar", func: "Tearing and grinding food", eruption: "10 - 11 years", roots: "2 roots", desc: "Unique among premolars as it commonly presents with two distinct roots (facial and lingual)." },
                ar: { name: "الضاحكة الأولى العلوية اليمنى", quad: "العلوي الأيمن (الربع الأول)", class: "ضاحكة / ضرس صغير", func: "تمزيق وطحن الطعام", eruption: "10 - 11 سنة", roots: "جذران", desc: "تتميز عن بقية الضواحك بامتلاكها غالباً جذرين منفصلين (دهليزي وحنكي)." }
            },
            {
                fdi: 13, universal: "6",
                en: { name: "Maxillary Right Canine", quad: "Maxillary Right (Quadrant 1)", class: "Canine", func: "Tearing and piercing food", eruption: "11 - 12 years", roots: "1 root", desc: "Also known as the eye tooth or cuspid. Possesses the longest root in the human dentition." },
                ar: { name: "الناب العلوي الأيمن", quad: "العلوي الأيمن (الربع الأول)", class: "ناب", func: "تمزيق وتقطيع الطعام", eruption: "11 - 12 سنة", roots: "جذر واحد", desc: "يُعرف بناب العين. يمتلك أطول جذر في الأسنان البشرية قاطبة." }
            },
            {
                fdi: 12, universal: "7",
                en: { name: "Maxillary Right Lateral Incisor", quad: "Maxillary Right (Quadrant 1)", class: "Incisor", func: "Cutting and shearing food", eruption: "8 - 9 years", roots: "1 root", desc: "Assists the central incisor in cutting food. Can occasionally present as a 'peg lateral'." },
                ar: { name: "الرباعية العلوية اليمنى", quad: "العلوي الأيمن (الربع الأول)", class: "قاطع جانبى", func: "تقطيع وقضم الطعام", eruption: "8 - 9 سنوات", roots: "جذر واحد", desc: "تساعد القاطع المركزي في تقطيع الطعام. قد تظهر أحياناً بشكل وتدي ضامر." }
            },
            {
                fdi: 11, universal: "8",
                en: { name: "Maxillary Right Central Incisor", quad: "Maxillary Right (Quadrant 1)", class: "Incisor", func: "Cutting and shearing food", eruption: "7 - 8 years", roots: "1 root", desc: "The most prominent tooth in the front of the mouth. Essential for aesthetics and speech phonetics." },
                ar: { name: "الثنية العلوية اليمنى", quad: "العلوي الأيمن (الربع الأول)", class: "قاطع مركزي", func: "تقطيع وقضم الطعام", eruption: "7 - 8 سنوات", roots: "جذر واحد", desc: "السن الأكثر بروزاً في مقدمة الفك. أساسي لمظهر الابتسامة ومخارج الحروف السليمة." }
            },
            {
                fdi: 21, universal: "9",
                en: { name: "Maxillary Left Central Incisor", quad: "Maxillary Left (Quadrant 2)", class: "Incisor", func: "Cutting and shearing food", eruption: "7 - 8 years", roots: "1 root", desc: "The central incisor in the upper left quadrant. Essential for front aesthetics and speech." },
                ar: { name: "الثنية العلوية اليسرى", quad: "العلوي الأيسر (الربع الثاني)", class: "قاطع مركزي", func: "تقطيع وقضم الطعام", eruption: "7 - 8 سنوات", roots: "جذر واحد", desc: "القاطع المركزي في الجانب العلوي الأيسر. أساسي لمخارج الحروف وجمال الابتسامة." }
            },
            {
                fdi: 22, universal: "10",
                en: { name: "Maxillary Left Lateral Incisor", quad: "Maxillary Left (Quadrant 2)", class: "Incisor", func: "Cutting and shearing food", eruption: "8 - 9 years", roots: "1 root", desc: "Assists the central incisor in cutting. Highly subject to anatomical shape variations." },
                ar: { name: "الرباعية العلوية اليسرى", quad: "العلوي الأيسر (الربع الثاني)", class: "قاطع جانبي", func: "تقطيع وقضم الطعام", eruption: "8 - 9 سنوات", roots: "جذر واحد", desc: "تساعد القاطع الثنية في تقطيع الطعام. عرضة لتشوهات وتنوعات تشريحية خلقية." }
            },
            {
                fdi: 23, universal: "11",
                en: { name: "Maxillary Left Canine", quad: "Maxillary Left (Quadrant 2)", class: "Canine", func: "Tearing and piercing food", eruption: "11 - 12 years", roots: "1 root", desc: "Cornerstone of the maxillary arch. Guides jaw movement during chewing (canine guidance)." },
                ar: { name: "الناب العلوي الأيسر", quad: "العلوي الأيسر (الربع الثاني)", class: "ناب", func: "تمزيق وتقطيع الطعام", eruption: "11 - 12 سنة", roots: "جذر واحد", desc: "حجر الزاوية في الفك العلوي. يوجه حركة الفكين أثناء المضغ والإطباق." }
            },
            {
                fdi: 24, universal: "12",
                en: { name: "Maxillary Left First Premolar", quad: "Maxillary Left (Quadrant 2)", class: "Premolar", func: "Tearing and grinding food", eruption: "10 - 11 years", roots: "2 roots", desc: "Typically exhibits two root canals and bifurcated roots. Plays a key role in mastication transition." },
                ar: { name: "الضاحكة الأولى العلوية اليسرى", quad: "العلوي الأيسر (الربع الثاني)", class: "ضاحكة / ضرس صغير", func: "تمزيق وطحن الطعام", eruption: "10 - 11 سنة", roots: "جذران", desc: "تمتلك عادة جذرين وقناتين جذريتين. تلعب دوراً انتقالياً هاماً في عملية الطحن." }
            },
            {
                fdi: 25, universal: "13",
                en: { name: "Maxillary Left Second Premolar", quad: "Maxillary Left (Quadrant 2)", class: "Premolar", func: "Tearing and grinding food", eruption: "10 - 12 years", roots: "1 root", desc: "Transitional tooth before the molars. Typically single-rooted." },
                ar: { name: "الضاحكة الثانية العلوية اليسرى", quad: "العلوي الأيسر (الربع الثاني)", class: "ضاحكة / ضرس صغير", func: "تمزيق وطحن الطعام", eruption: "10 - 12 سنة", roots: "جذر واحد", desc: "سن انتقالي يسبق الأضراس الكبيرة. وعادة ما يحتوي على جذر واحد." }
            },
            {
                fdi: 26, universal: "14",
                en: { name: "Maxillary Left First Molar", quad: "Maxillary Left (Quadrant 2)", class: "Molar", func: "Grinding and crushing food", eruption: "6 - 7 years", roots: "3 roots", desc: "Large multi-cuspid molar. Cornerstone of permanent occlusion. Erupts behind primary molars." },
                ar: { name: "الرحى الأولى العلوية اليسرى", quad: "العلوي الأيسر (الربع الثاني)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "6 - 7 سنوات", roots: "3 جذور", desc: "ضرس كبير متعدد الحدبات. أساس الإطباق الدائم المتوازن. يبزغ خلف الأضراس اللبنية." }
            },
            {
                fdi: 27, universal: "15",
                en: { name: "Maxillary Left Second Molar", quad: "Maxillary Left (Quadrant 2)", class: "Molar", func: "Grinding and crushing food", eruption: "12 - 13 years", roots: "3 roots", desc: "Assists the first molar in crushing forces. Roots are closer together than the first molar." },
                ar: { name: "الرحى الثانية العلوية اليسرى", quad: "العلوي الأيسر (الربع الثاني)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "12 - 13 سنة", roots: "3 جذور", desc: "تساعد الضرس الأول في طحن الطعام. جذورها متقاربة أكثر مقارنة بالضرس الأول." }
            },
            {
                fdi: 28, universal: "16",
                en: { name: "Maxillary Left Third Molar", quad: "Maxillary Left (Quadrant 2)", class: "Molar", func: "Grinding and crushing food", eruption: "17 - 21 years", roots: "3 roots", desc: "Commonly called the upper left wisdom tooth. Often removed due to lack of arch space." },
                ar: { name: "الرحى الثالثة العلوية اليسرى (ضرس العقل)", quad: "العلوي الأيسر (الربع الثاني)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "17 - 21 سنة", roots: "3 جذور", desc: "ضرس العقل العلوي الأيسر. غالباً ما يتم خلعه لعدم وجود مساحة كافية بالفك." }
            }
        ],
        lower: [
            {
                fdi: 48, universal: "32",
                en: { name: "Mandibular Right Third Molar", quad: "Mandibular Right (Quadrant 4)", class: "Molar", func: "Grinding and crushing food", eruption: "17 - 21 years", roots: "2 roots", desc: "Lower right wisdom tooth. High incidence of horizontal or angular impaction." },
                ar: { name: "الرحى الثالثة السفلية اليمنى (ضرس العقل)", quad: "السفلي الأيمن (الربع الرابع)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "17 - 21 سنة", roots: "جذران", desc: "ضرس العقل السفلي الأيمن. يسجل أعلى نسبة انطمار أفقي أو مائل بالفك السفلي." }
            },
            {
                fdi: 47, universal: "31",
                en: { name: "Mandibular Right Second Molar", quad: "Mandibular Right (Quadrant 4)", class: "Molar", func: "Grinding and crushing food", eruption: "11 - 13 years", roots: "2 roots", desc: "Features a symmetrical cross-shaped occlusal groove pattern. Dual roots." },
                ar: { name: "الرحى الثانية السفلية اليمنى", quad: "السفلي الأيمن (الربع الرابع)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "11 - 13 سنة", roots: "جذران", desc: "تتميز بنمط أخاديد إطباقية متقاطعة على شكل (+) ولها جذران قويان." }
            },
            {
                fdi: 46, universal: "30",
                en: { name: "Mandibular Right First Molar", quad: "Mandibular Right (Quadrant 4)", class: "Molar", func: "Grinding and crushing food", eruption: "6 - 7 years", roots: "2 roots", desc: "Typically the first permanent tooth to erupt. Has 5 cusps and is critical for mechanical chewing efficiency." },
                ar: { name: "الرحى الأولى السفلية اليمنى", quad: "السفلي الأيمن (الربع الرابع)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "6 - 7 سنوات", roots: "جذران", desc: "أول سن دائم يبزغ في فم الطفل عادةً. يحتوي على 5 حدبات ومحوري للمضغ." }
            },
            {
                fdi: 45, universal: "29",
                en: { name: "Mandibular Right Second Premolar", quad: "Mandibular Right (Quadrant 4)", class: "Premolar", func: "Tearing and grinding food", eruption: "11 - 12 years", roots: "1 root", desc: "Frequently has three cusps (one buccal, two lingual) in a Y-shaped pattern." },
                ar: { name: "الضاحكة الثانية السفلية اليمنى", quad: "السفلي الأيمن (الربع الرابع)", class: "ضاحكة / ضرس صغير", func: "تمزيق وطحن الطعام", eruption: "11 - 12 سنة", roots: "جذر واحد", desc: "تحتوي غالباً على 3 حدبات (واحدة دهليزية واثنتان لسانيتان) مرتبة كحرف Y." }
            },
            {
                fdi: 44, universal: "28",
                en: { name: "Mandibular Right First Premolar", quad: "Mandibular Right (Quadrant 4)", class: "Premolar", func: "Tearing and grinding food", eruption: "10 - 12 years", roots: "1 root", desc: "Has a prominent buccal cusp and a small non-functional lingual cusp." },
                ar: { name: "الضاحكة الأولى السفلية اليمنى", quad: "السفلي الأيمن (الربع الرابع)", class: "ضاحكة / ضرس صغير", func: "تمزيق وطحن الطعام", eruption: "10 - 12 سنة", roots: "جذر واحد", desc: "تمتلك حدبة دهليزية بارزة جداً وحدبة لسانية صغيرة غير وظيفية." }
            },
            {
                fdi: 43, universal: "27",
                en: { name: "Mandibular Right Canine", quad: "Mandibular Right (Quadrant 4)", class: "Canine", func: "Tearing and piercing food", eruption: "9 - 10 years", roots: "1 root", desc: "Similar to the upper canine but slightly narrower. Very long single root." },
                ar: { name: "الناب السفلي الأيمن", quad: "السفلي الأيمن (الربع الرابع)", class: "ناب", func: "تمزيق وتقطيع الطعام", eruption: "9 - 10 سنوات", roots: "جذر واحد", desc: "شبه الناب العلوي لكنه أضيق قليلاً وجذره طويل ومفرد." }
            },
            {
                fdi: 42, universal: "26",
                en: { name: "Mandibular Right Lateral Incisor", quad: "Mandibular Right (Quadrant 4)", class: "Incisor", func: "Cutting and shearing food", eruption: "7 - 8 years", roots: "1 root", desc: "Slightly larger than the mandibular central incisor. Single root structure." },
                ar: { name: "الرباعية السفلية اليمنى", quad: "السفلي الأيمن (الربع الرابع)", class: "قاطع جانبي", func: "تقطيع وقضم الطعام", eruption: "7 - 8 سنوات", roots: "جذر واحد", desc: "أكبر حجماً بقليل من القاطع المركزي السفلي، ولها جذر مفرد." }
            },
            {
                fdi: 41, universal: "25",
                en: { name: "Mandibular Right Central Incisor", quad: "Mandibular Right (Quadrant 4)", class: "Incisor", func: "Cutting and shearing food", eruption: "6 - 7 years", roots: "1 root", desc: "The smallest tooth in the permanent dentition. Positioned right of the midline." },
                ar: { name: "الثنية السفلية اليمنى", quad: "السفلي الأيمن (الربع الرابع)", class: "قاطع مركزي", func: "تقطيع وقضم الطعام", eruption: "6 - 7 سنوات", roots: "جذر واحد", desc: "أصغر سن في الأسنان الدائمة، تقع يمين خط المنتصف السريري مباشرة." }
            },
            {
                fdi: 31, universal: "24",
                en: { name: "Mandibular Left Central Incisor", quad: "Mandibular Left (Quadrant 3)", class: "Incisor", func: "Cutting and shearing food", eruption: "6 - 7 years", roots: "1 root", desc: "Smallest permanent tooth. Positioned left of the lower midline." },
                ar: { name: "الثنية السفلية اليسرى", quad: "السفلي الأيسر (الربع الثالث)", class: "قاطع مركزي", func: "تقطيع وقضم الطعام", eruption: "6 - 7 سنوات", roots: "جذر واحد", desc: "أصغر سن دائمة، تقع على يسار خط المنتصف السريري للفك السفلي." }
            },
            {
                fdi: 32, universal: "23",
                en: { name: "Mandibular Left Lateral Incisor", quad: "Mandibular Left (Quadrant 3)", class: "Incisor", func: "Cutting and shearing food", eruption: "7 - 8 years", roots: "1 root", desc: "Assists in cutting. Crown is slightly tilted distally on the root." },
                ar: { name: "الرباعية السفلية اليسرى", quad: "السفلي الأيسر (الربع الثالث)", class: "قاطع جانبي", func: "تقطيع وقضم الطعام", eruption: "7 - 8 سنوات", roots: "جذر واحد", desc: "تساعد في تقطيع الطعام. يميل تاجها قليلاً نحو الخلف (الجانب الوحشي)." }
            },
            {
                fdi: 33, universal: "22",
                en: { name: "Mandibular Left Canine", quad: "Mandibular Left (Quadrant 3)", class: "Canine", func: "Tearing and piercing food", eruption: "9 - 10 years", roots: "1 root", desc: "Thick cusp structure for canine guidance. Erupts prior to upper canine." },
                ar: { name: "الناب السفلي الأيسر", quad: "السفلي الأيسر (الربع الثالث)", class: "ناب", func: "تمزيق وتقطيع الطعام", eruption: "9 - 10 سنوات", roots: "جذر واحد", desc: "كتلة تشريحية قوية للمساعدة في توجيه الفكين. يبزغ قبل الناب العلوي." }
            },
            {
                fdi: 34, universal: "21",
                en: { name: "Mandibular Left First Premolar", quad: "Mandibular Left (Quadrant 3)", class: "Premolar", func: "Tearing and grinding food", eruption: "10 - 12 years", roots: "1 root", desc: "Possesses a highly angled occlusal table. Transverse ridge present." },
                ar: { name: "الضاحكة الأولى السفلية اليسرى", quad: "السفلي الأيسر (الربع الثالث)", class: "ضاحكة / ضرس صغير", func: "تمزيق وطحن الطعام", eruption: "10 - 12 سنة", roots: "جذر واحد", desc: "تتميز بسطح إطباقي شديد الميلان ووجود عرف مستعرض بارز." }
            },
            {
                fdi: 35, universal: "20",
                en: { name: "Mandibular Left Second Premolar", quad: "Mandibular Left (Quadrant 3)", class: "Premolar", func: "Tearing and grinding food", eruption: "11 - 12 years", roots: "1 root", desc: "Often acts as space-maintainer target. Erupts below primary second molar." },
                ar: { name: "الضاحكة الثانية السفلية اليسرى", quad: "السفلي الأيسر (الربع الثالث)", class: "ضاحكة / ضرس صغير", func: "تمزيق وطحن الطعام", eruption: "11 - 12 سنة", roots: "جذر واحد", desc: "تبزغ تحت الرحى اللبنية الثانية، وغالباً ما تكون هدفاً لحفظ مسافات الفك." }
            },
            {
                fdi: 36, universal: "19",
                en: { name: "Mandibular Left First Molar", quad: "Mandibular Left (Quadrant 3)", class: "Molar", func: "Grinding and crushing food", eruption: "6 - 7 years", roots: "2 roots", desc: "Important dental anchor. High masticatory load capacity." },
                ar: { name: "الرحى الأولى السفلية اليسرى", quad: "السفلي الأيسر (الربع الثالث)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "6 - 7 سنوات", roots: "جذران", desc: "دعامة سنية فائقة الأهمية بالفك. تتحمل قوى مضغ هائلة وتملك جذرين." }
            },
            {
                fdi: 37, universal: "18",
                en: { name: "Mandibular Left Second Molar", quad: "Mandibular Left (Quadrant 3)", class: "Molar", func: "Grinding and crushing food", eruption: "11 - 13 years", roots: "2 roots", desc: "Grinds food. Dual-rooted, with slightly fused roots sometimes." },
                ar: { name: "الرحى الثانية السفلية اليسرى", quad: "السفلي الأيسر (الربع الثالث)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "11 - 13 سنة", roots: "جذران", desc: "تطحن الطعام، لها جذران متقاربان وقد تظهر مندمجة جزئياً أحياناً." }
            },
            {
                fdi: 38, universal: "17",
                en: { name: "Mandibular Left Third Molar", quad: "Mandibular Left (Quadrant 3)", class: "Molar", func: "Grinding and crushing food", eruption: "17 - 21 years", roots: "2 roots", desc: "Lower left wisdom tooth. Often surgically extracted due to pericoronitis or impaction." },
                ar: { name: "الرحى الثالثة السفلية اليسرى (ضرس العقل)", quad: "السفلي الأيسر (الربع الثالث)", class: "ضرس / رحى", func: "طحن وتفتيت الطعام", eruption: "17 - 21 سنة", roots: "جذران", desc: "ضرس العقل السفلي الأيسر. يخلع جراحياً بكثرة نتيجة الالتهابات المتكررة حول التاج." }
            }
        ]
    };

    const primaryTeeth = {
        upper: [
            {
                fdi: 55, universal: "A",
                en: { name: "Primary Maxillary Right Second Molar", quad: "Maxillary Right (Quadrant 5)", class: "Deciduous Molar", func: "Grinding food", eruption: "25 - 33 months", roots: "3 roots", desc: "Resembles permanent first molar in anatomy. Replaced by permanent second premolar." },
                ar: { name: "الرحى اللبنية الثانية العلوية اليمنى", quad: "العلوي الأيمن اللبني (الربع الخامس)", class: "ضرس لبني", func: "طحن الطعام", eruption: "25 - 33 شهراً", roots: "3 جذور", desc: "تشبه تشريحياً الضرس الدائم الأول. تسقط لتبزغ مكانها الضاحكة الثانية الدائمة." }
            },
            {
                fdi: 54, universal: "B",
                en: { name: "Primary Maxillary Right First Molar", quad: "Maxillary Right (Quadrant 5)", class: "Deciduous Molar", func: "Grinding food", eruption: "13 - 19 months", roots: "3 roots", desc: "Atypical crown morphology. Replaced by permanent first premolar." },
                ar: { name: "الرحى اللبنية الأولى العلوية اليمنى", quad: "العلوي الأيمن اللبني (الربع الخامس)", class: "ضرس لبني", func: "طحن الطعام", eruption: "13 - 19 شهراً", roots: "3 جذور", desc: "تمتاز بتاج غير نمطي الشكل. تسقط لتبزغ مكانها الضاحكة الأولى الدائمة." }
            },
            {
                fdi: 53, universal: "C",
                en: { name: "Primary Maxillary Right Canine", quad: "Maxillary Right (Quadrant 5)", class: "Deciduous Canine", func: "Tearing food", eruption: "16 - 22 months", roots: "1 root", desc: "Sharp pointed cusp. Replaced by permanent canine." },
                ar: { name: "الناب اللبني العلوي الأيمن", quad: "العلوي الأيمن اللبني (الربع الخامس)", class: "ناب لبني", func: "تمزيق الطعام", eruption: "16 - 22 شهراً", roots: "جذر واحد", desc: "يمتلك حدبة حادة ومدببة. يسقط ليحل محله الناب الدائم." }
            },
            {
                fdi: 52, universal: "D",
                en: { name: "Primary Maxillary Right Lateral Incisor", quad: "Maxillary Right (Quadrant 5)", class: "Deciduous Incisor", func: "Cutting food", eruption: "9 - 13 months", roots: "1 root", desc: "Similar shape but smaller than central. Replaced by permanent lateral incisor." },
                ar: { name: "الرباعية اللبنية العلوية اليمنى", quad: "العلوي الأيمن اللبني (الربع الخامس)", class: "قاطع لبني جانبي", func: "تقطيع الطعام", eruption: "9 - 13 شهراً", roots: "جذر واحد", desc: "مشابهة للثنية لكنها أصغر حجماً. تسقط لتستبدل بالقاطع الجانبي الدائم." }
            },
            {
                fdi: 51, universal: "E",
                en: { name: "Primary Maxillary Right Central Incisor", quad: "Maxillary Right (Quadrant 5)", class: "Deciduous Incisor", func: "Cutting food", eruption: "8 - 12 months", roots: "1 root", desc: "Crown is wider mesiodistally than tall. Replaced by permanent central." },
                ar: { name: "الثنية اللبنية العلوية اليمنى", quad: "العلوي الأيمن اللبني (الربع الخامس)", class: "قاطع لبني مركزي", func: "تقطيع الطعام", eruption: "8 - 12 شهراً", roots: "جذر واحد", desc: "عرض تاجها أكبر من ارتفاعه الطولي. تسقط ليحل محلها القاطع المركزي الدائم." }
            },
            {
                fdi: 61, universal: "F",
                en: { name: "Primary Maxillary Left Central Incisor", quad: "Maxillary Left (Quadrant 6)", class: "Deciduous Incisor", func: "Cutting food", eruption: "8 - 12 months", roots: "1 root", desc: "Deciduous central incisor on left. Replaced by permanent central." },
                ar: { name: "الثنية اللبنية العلوية اليسرى", quad: "العلوي الأيسر اللبني (الربع السادس)", class: "قاطع لبني مركزي", func: "تقطيع الطعام", eruption: "8 - 12 شهراً", roots: "جذر واحد", desc: "القاطع المركزي اللبني في الجانب الأيسر. يسقط ويستبدل بالثنية الدائمة." }
            },
            {
                fdi: 62, universal: "G",
                en: { name: "Primary Maxillary Left Lateral Incisor", quad: "Maxillary Left (Quadrant 6)", class: "Deciduous Incisor", func: "Cutting food", eruption: "9 - 13 months", roots: "1 root", desc: "Deciduous lateral incisor on left. Replaced by permanent lateral." },
                ar: { name: "الرباعية اللبنية العلوية اليسرى", quad: "العلوي الأيسر اللبني (الربع السادس)", class: "قاطع لبني جانبي", func: "تقطيع الطعام", eruption: "9 - 13 شهراً", roots: "جذر واحد", desc: "القاطع الجانبي اللبني الأيسر. يسقط ويستبدل بالرباعية الدائمة." }
            },
            {
                fdi: 63, universal: "H",
                en: { name: "Primary Maxillary Left Canine", quad: "Maxillary Left (Quadrant 6)", class: "Deciduous Canine", func: "Tearing food", eruption: "16 - 22 months", roots: "1 root", desc: "Primary canine. Replaced by permanent canine." },
                ar: { name: "الناب اللبني العلوي الأيسر", quad: "العلوي الأيسر اللبني (الربع السادس)", class: "ناب لبني", func: "تمزيق الطعام", eruption: "16 - 22 شهراً", roots: "جذر واحد", desc: "الناب اللبني العلوي الأيسر. يسقط ويستبدل بالناب الدائم." }
            },
            {
                fdi: 64, universal: "I",
                en: { name: "Primary Maxillary Left First Molar", quad: "Maxillary Left (Quadrant 6)", class: "Deciduous Molar", func: "Grinding food", eruption: "13 - 19 months", roots: "3 roots", desc: "Primary molar. Replaced by permanent first premolar." },
                ar: { name: "الرحى اللبنية الأولى العلوية اليسرى", quad: "العلوي الأيسر اللبني (الربع السادس)", class: "ضرس لبني", func: "طحن الطعام", eruption: "13 - 19 شهراً", roots: "3 جذور", desc: "الضرس اللبني الأول في الجانب الأيسر. يفسح المجال لاحقاً للضاحكة الأولى." }
            },
            {
                fdi: 65, universal: "J",
                en: { name: "Primary Maxillary Left Second Molar", quad: "Maxillary Left (Quadrant 6)", class: "Deciduous Molar", func: "Grinding food", eruption: "25 - 33 months", roots: "3 roots", desc: "Primary second molar. Replaced by permanent second premolar." },
                ar: { name: "الرحى اللبنية الثانية العلوية اليسرى", quad: "العلوي الأيسر اللبني (الربع السادس)", class: "ضرس لبني", func: "طحن الطعام", eruption: "25 - 33 شهراً", roots: "3 جذور", desc: "الضرس اللبني الثاني في الجانب الأيسر. يستبدل سريرياً بالضاحكة الثانية الدائمة." }
            }
        ],
        lower: [
            {
                fdi: 85, universal: "T",
                en: { name: "Primary Mandibular Right Second Molar", quad: "Mandibular Right (Quadrant 8)", class: "Deciduous Molar", func: "Grinding food", eruption: "23 - 31 months", roots: "2 roots", desc: "Resembles permanent mandibular first molar. Replaced by permanent second premolar." },
                ar: { name: "الرحى اللبنية الثانية السفلية اليمنى", quad: "السفلي الأيمن اللبني (الربع الثامن)", class: "ضرس لبني", func: "طحن الطعام", eruption: "23 - 31 شهراً", roots: "جذران", desc: "يشبه تشريحياً الضرس الدائم السفلي الأول. يستبدل بالضاحكة الثانية الدائمة." }
            },
            {
                fdi: 84, universal: "S",
                en: { name: "Primary Mandibular Right First Molar", quad: "Mandibular Right (Quadrant 8)", class: "Deciduous Molar", func: "Grinding food", eruption: "14 - 18 months", roots: "2 roots", desc: "Distinctive anatomy with strong mesiobuccal bulge (tubercle of Zuckerkandl)." },
                ar: { name: "الرحى اللبنية الأولى السفلية اليمنى", quad: "السفلي الأيمن اللبني (الربع الثامن)", class: "ضرس لبني", func: "طحن الطعام", eruption: "14 - 18 شهراً", roots: "جذران", desc: "يمتاز ببروز دهليزي أنسي قوي يُعرف بحدبة زوكركاندل التشريحية." }
            },
            {
                fdi: 83, universal: "R",
                en: { name: "Primary Mandibular Right Canine", quad: "Mandibular Right (Quadrant 8)", class: "Deciduous Canine", func: "Tearing food", eruption: "17 - 23 months", roots: "1 root", desc: "Narrower mesiodistally than upper primary canine. Replaced by permanent canine." },
                ar: { name: "الناب اللبني السفلي الأيمن", quad: "السفلي الأيمن اللبني (الربع الثامن)", class: "ناب لبني", func: "تمزيق الطعام", eruption: "17 - 23 شهراً", roots: "جذر واحد", desc: "أضيق في القطر الأفقي من الناب العلوي. يستبدل بالناب السفلي الدائم." }
            },
            {
                fdi: 82, universal: "Q",
                en: { name: "Primary Mandibular Right Lateral Incisor", quad: "Mandibular Right (Quadrant 8)", class: "Deciduous Incisor", func: "Cutting food", eruption: "10 - 16 months", roots: "1 root", desc: "Small deciduous lateral. Replaced by permanent lateral." },
                ar: { name: "الرباعية اللبنية السفلية اليمنى", quad: "السفلي الأيمن اللبني (الربع الثامن)", class: "قاطع لبني جانبي", func: "تقطيع الطعام", eruption: "10 - 16 شهراً", roots: "جذر واحد", desc: "قاطع لبني جانبي سفلي صغير. يستبدل بالرباعية الدائمة السفلية." }
            },
            {
                fdi: 81, universal: "P",
                en: { name: "Primary Mandibular Right Central Incisor", quad: "Mandibular Right (Quadrant 8)", class: "Deciduous Incisor", func: "Cutting food", eruption: "6 - 10 months", roots: "1 root", desc: "Usually the very first primary tooth to erupt in an infant's mouth." },
                ar: { name: "الثنية اللبنية السفلية اليمنى", quad: "السفلي الأيمن اللبني (الربع الثامن)", class: "قاطع لبني مركزي", func: "تقطيع الطعام", eruption: "6 - 10 أشهر", roots: "جذر واحد", desc: "غالباً ما تكون أول سن لبنية تبزغ في فم الرضيع على الإطلاق." }
            },
            {
                fdi: 71, universal: "O",
                en: { name: "Primary Mandibular Left Central Incisor", quad: "Mandibular Left (Quadrant 7)", class: "Deciduous Incisor", func: "Cutting food", eruption: "6 - 10 months", roots: "1 root", desc: "Primary central left. Replaced by permanent central." },
                ar: { name: "الثنية اللبنية السفلية اليسرى", quad: "السفلي الأيسر اللبني (الربع السابع)", class: "قاطع لبني مركزي", func: "تقطيع الطعام", eruption: "6 - 10 أشهر", roots: "جذر واحد", desc: "القاطع اللبني المركزي السفلي الأيسر. يستبدل بالثنية الدائمة السفلية." }
            },
            {
                fdi: 72, universal: "N",
                en: { name: "Primary Mandibular Left Lateral Incisor", quad: "Mandibular Left (Quadrant 7)", class: "Deciduous Incisor", func: "Cutting food", eruption: "10 - 16 months", roots: "1 root", desc: "Primary lateral left. Replaced by permanent lateral." },
                ar: { name: "الرباعية اللبنية السفلية اليسرى", quad: "السفلي الأيسر اللبني (الربع السابع)", class: "قاطع لبني جانبي", func: "تقطيع الطعام", eruption: "10 - 16 شهراً", roots: "جذر واحد", desc: "القاطع اللبني الجانبي السفلي الأيسر. يستبدل بالرباعية الدائمة." }
            },
            {
                fdi: 73, universal: "M",
                en: { name: "Primary Mandibular Left Canine", quad: "Mandibular Left (Quadrant 7)", class: "Deciduous Canine", func: "Tearing food", eruption: "17 - 23 months", roots: "1 root", desc: "Primary canine. Replaced by permanent canine." },
                ar: { name: "الناب اللبني السفلي الأيسر", quad: "السفلي الأيسر اللبني (الربع السابع)", class: "ناب لبني", func: "تمزيق الطعام", eruption: "17 - 23 شهراً", roots: "جذر واحد", desc: "الناب اللبني السفلي الأيسر. يستبدل بالناب الدائم السفلي." }
            },
            {
                fdi: 74, universal: "L",
                en: { name: "Primary Mandibular Left First Molar", quad: "Mandibular Left (Quadrant 7)", class: "Deciduous Molar", func: "Grinding food", eruption: "14 - 18 months", roots: "2 roots", desc: "Primary molar. Replaced by permanent first premolar." },
                ar: { name: "الرحى اللبنية الأولى السفلية اليسرى", quad: "السفلي الأيسر اللبني (الربع السابع)", class: "ضرس لبني", func: "طحن الطعام", eruption: "14 - 18 شهراً", roots: "جذران", desc: "الضرس اللبني الأول السفلي الأيسر. يستبدل بالضاحكة الأولى الدائمة." }
            },
            {
                fdi: 75, universal: "K",
                en: { name: "Primary Mandibular Left Second Molar", quad: "Mandibular Left (Quadrant 7)", class: "Deciduous Molar", func: "Grinding food", eruption: "23 - 31 months", roots: "2 roots", desc: "Primary second molar left. Replaced by permanent second premolar." },
                ar: { name: "الرحى اللبنية الثانية السفلية اليسرى", quad: "السفلي الأيسر اللبني (الربع السابع)", class: "ضرس لبني", func: "طحن الطعام", eruption: "23 - 31 شهراً", roots: "جذران", desc: "الضرس اللبني الثاني السفلي الأيسر. يفسح المجال للضاحكة الثانية الدائمة." }
            }
        ]
    };

    // State Variables
    let currentSystem = 'fdi'; // 'fdi' or 'universal'
    let currentDentition = 'adult'; // 'adult' or 'primary'
    let selectedTooth = null;

    // Elements
    const dentitionSelect = document.getElementById('dentition-select');
    const fdiBtn = document.getElementById('fdi-btn');
    const universalBtn = document.getElementById('universal-btn');
    const upperJawRow = document.getElementById('upper-jaw-row');
    const lowerJawRow = document.getElementById('lower-jaw-row');

    const toothInfoCard = document.getElementById('tooth-info-card');
    const selectedToothName = document.getElementById('selected-tooth-name');
    const selectedToothDesc = document.getElementById('selected-tooth-desc');
    const selectedToothDetails = document.getElementById('selected-tooth-details');

    const detailFdi = document.getElementById('detail-fdi');
    const detailUniversal = document.getElementById('detail-universal');
    const detailQuadrant = document.getElementById('detail-quadrant');
    const detailClass = document.getElementById('detail-class');
    const detailFunction = document.getElementById('detail-function');
    const detailEruption = document.getElementById('detail-eruption');
    const detailRoots = document.getElementById('detail-roots');

    // Initialize Chart
    function init() {
        renderChart();

        // Event listeners
        dentitionSelect.addEventListener('change', (e) => {
            currentDentition = e.target.value;
            selectedTooth = null;
            clearDetails();
            renderChart();
        });

        fdiBtn.addEventListener('click', () => {
            if (currentSystem === 'fdi') return;
            currentSystem = 'fdi';
            fdiBtn.classList.add('active');
            universalBtn.classList.remove('active');
            updateTeethLabels();
        });

        universalBtn.addEventListener('click', () => {
            if (currentSystem === 'universal') return;
            currentSystem = 'universal';
            universalBtn.classList.add('active');
            fdiBtn.classList.remove('active');
            updateTeethLabels();
        });

        // Listen to global language change event
        document.addEventListener('DentalHubLangChanged', () => {
            clearDetails();
            updateTeethLabels();
        });
    }

    // Render the layout
    function renderChart() {
        upperJawRow.innerHTML = '';
        lowerJawRow.innerHTML = '';

        // Check if layout needs to adjust columns for Primary vs Adult
        if (currentDentition === 'primary') {
            upperJawRow.className = "tooth-row primary-row";
            lowerJawRow.className = "tooth-row primary-row";
        } else {
            upperJawRow.className = "tooth-row";
            lowerJawRow.className = "tooth-row";
        }

        const dataSet = currentDentition === 'adult' ? permanentTeeth : primaryTeeth;

        // Render Upper
        dataSet.upper.forEach(tooth => {
            const toothEl = createToothElement(tooth);
            upperJawRow.appendChild(toothEl);
        });

        // Render Lower
        dataSet.lower.forEach(tooth => {
            const toothEl = createToothElement(tooth);
            lowerJawRow.appendChild(toothEl);
        });
    }

    // Create single tooth box
    function createToothElement(tooth) {
        const div = document.createElement('div');
        div.className = 'tooth-item';
        div.setAttribute('data-fdi', tooth.fdi);
        div.setAttribute('data-universal', tooth.universal);
        
        // Show correct label based on system
        div.textContent = currentSystem === 'fdi' ? tooth.fdi : tooth.universal;

        // Highlight if selected
        if (selectedTooth && selectedTooth.fdi === tooth.fdi) {
            div.classList.add('selected');
        }

        div.addEventListener('click', () => {
            // Remove previous selection highlight
            document.querySelectorAll('.tooth-item').forEach(el => el.classList.remove('selected'));
            
            // Add highlight
            div.classList.add('selected');
            selectedTooth = tooth;
            displayToothDetails(tooth);
        });

        return div;
    }

    // Update labels inside cards dynamically
    function updateTeethLabels() {
        document.querySelectorAll('.tooth-item').forEach(el => {
            const fdi = el.getAttribute('data-fdi');
            const universal = el.getAttribute('data-universal');
            el.textContent = currentSystem === 'fdi' ? fdi : universal;
        });

        // If something is selected, re-display details to update active tags
        if (selectedTooth) {
            displayToothDetails(selectedTooth);
        }
    }

    // Load tooth details into panel
    function displayToothDetails(tooth) {
        const lang = document.documentElement.getAttribute('lang') || 'en';
        const data = lang === 'ar' ? tooth.ar : tooth.en;

        selectedToothName.textContent = data.name;
        selectedToothDesc.textContent = data.desc;
        
        detailFdi.textContent = tooth.fdi;
        detailUniversal.textContent = tooth.universal;
        detailQuadrant.textContent = data.quad;
        detailClass.textContent = data.class;
        detailFunction.textContent = data.func;
        detailEruption.textContent = data.eruption;
        detailRoots.textContent = data.roots;

        selectedToothDetails.style.display = 'block';
    }

    // Reset details side card
    function clearDetails() {
        const lang = document.documentElement.getAttribute('lang') || 'en';
        if (lang === 'ar') {
            selectedToothName.textContent = 'اختر سنّاً';
            selectedToothDesc.textContent = 'انقر على أي سن في مخطط الفك لعرض إحداثيات الربع التشريحي، أسماء السن، فترات البزوغ الطبيعية، تفاصيل الجذور، والخصائص الوظيفية.';
        } else {
            selectedToothName.textContent = 'Select a Tooth';
            selectedToothDesc.textContent = 'Click on any tooth block in the arch grid to load its anatomical quadrant coordinates, naming definitions, standard eruption thresholds, root structures, and function parameters.';
        }
        selectedToothDetails.style.display = 'none';
    }

    // Run setup
    init();
})();
