// Dental Tools Hub - Dental Eruption Age Calculator Javascript (Bilingual Version)

(function() {
    // 1. Teeth Datasets with Eruption Windows (expressed in Years)
    const permanentEruption = {
        upper: [
            { fdi: 18, startAge: 17, endAge: 21, en: { name: "Maxillary Right Third Molar" }, ar: { name: "الرحى الثالثة العلوي الأيمن (ضرس العقل)" } },
            { fdi: 17, startAge: 12, endAge: 13, en: { name: "Maxillary Right Second Molar" }, ar: { name: "الرحى الثانية العلوي الأيمن" } },
            { fdi: 16, startAge: 6, endAge: 7, en: { name: "Maxillary Right First Molar" }, ar: { name: "الرحى الأولى العلوي الأيمن" } },
            { fdi: 15, startAge: 10, endAge: 12, en: { name: "Maxillary Right Second Premolar" }, ar: { name: "الضاحكة الثانية العلوي الأيمن" } },
            { fdi: 14, startAge: 10, endAge: 11, en: { name: "Maxillary Right First Premolar" }, ar: { name: "الضاحكة الأولى العلوي الأيمن" } },
            { fdi: 13, startAge: 11, endAge: 12, en: { name: "Maxillary Right Canine" }, ar: { name: "الناب العلوي الأيمن" } },
            { fdi: 12, startAge: 8, endAge: 9, en: { name: "Maxillary Right Lateral Incisor" }, ar: { name: "الرباعية العلوية اليمنى" } },
            { fdi: 11, startAge: 7, endAge: 8, en: { name: "Maxillary Right Central Incisor" }, ar: { name: "الثنية العلوية اليمنى" } },
            { fdi: 21, startAge: 7, endAge: 8, en: { name: "Maxillary Left Central Incisor" }, ar: { name: "الثنية العلوية اليسرى" } },
            { fdi: 22, startAge: 8, endAge: 9, en: { name: "Maxillary Left Lateral Incisor" }, ar: { name: "الرباعية العلوية اليسرى" } },
            { fdi: 23, startAge: 11, endAge: 12, en: { name: "Maxillary Left Canine" }, ar: { name: "الناب العلوي الأيسر" } },
            { fdi: 24, startAge: 10, endAge: 11, en: { name: "Maxillary Left First Premolar" }, ar: { name: "الضاحكة الأولى العلوية اليسرى" } },
            { fdi: 25, startAge: 10, endAge: 12, en: { name: "Maxillary Left Second Premolar" }, ar: { name: "الضاحكة الثانية العلوية اليسرى" } },
            { fdi: 26, startAge: 6, endAge: 7, en: { name: "Maxillary Left First Molar" }, ar: { name: "الرحى الأولى العلوية اليسرى" } },
            { fdi: 27, startAge: 12, endAge: 13, en: { name: "Maxillary Left Second Molar" }, ar: { name: "الرحى الثانية العلوية اليسرى" } },
            { fdi: 28, startAge: 17, endAge: 21, en: { name: "Maxillary Left Third Molar" }, ar: { name: "الرحى الثالثة العلوية اليسرى (ضرس العقل)" } }
        ],
        lower: [
            { fdi: 48, startAge: 17, endAge: 21, en: { name: "Mandibular Right Third Molar" }, ar: { name: "الرحى الثالثة السفلي الأيمن (ضرس العقل)" } },
            { fdi: 47, startAge: 11, endAge: 13, en: { name: "Mandibular Right Second Molar" }, ar: { name: "الرحى الثانية السفلي الأيمن" } },
            { fdi: 46, startAge: 6, endAge: 7, en: { name: "Mandibular Right First Molar" }, ar: { name: "الرحى الأولى السفلي الأيمن" } },
            { fdi: 45, startAge: 11, endAge: 12, en: { name: "Mandibular Right Second Premolar" }, ar: { name: "الضاحكة الثانية السفلي الأيمن" } },
            { fdi: 44, startAge: 10, endAge: 12, en: { name: "Mandibular Right First Premolar" }, ar: { name: "الضاحكة الأولى السفلي الأيمن" } },
            { fdi: 43, startAge: 9, endAge: 10, en: { name: "Mandibular Right Canine" }, ar: { name: "الناب السفلي الأيمن" } },
            { fdi: 42, startAge: 7, endAge: 8, en: { name: "Mandibular Right Lateral Incisor" }, ar: { name: "الرباعية السفلية اليمنى" } },
            { fdi: 41, startAge: 6, endAge: 7, en: { name: "Mandibular Right Central Incisor" }, ar: { name: "الثنية السفلية اليمنى" } },
            { fdi: 31, startAge: 6, endAge: 7, en: { name: "Mandibular Left Central Incisor" }, ar: { name: "الثنية السفلية اليسرى" } },
            { fdi: 32, startAge: 7, endAge: 8, en: { name: "Mandibular Left Lateral Incisor" }, ar: { name: "الرباعية السفلية اليسرى" } },
            { fdi: 33, startAge: 9, endAge: 10, en: { name: "Mandibular Left Canine" }, ar: { name: "الناب السفلي الأيسر" } },
            { fdi: 34, startAge: 10, endAge: 12, en: { name: "Mandibular Left First Premolar" }, ar: { name: "الضاحكة الأولى السفلية اليسرى" } },
            { fdi: 35, startAge: 11, endAge: 12, en: { name: "Mandibular Left Second Premolar" }, ar: { name: "الضاحكة الثانية السفلية اليسرى" } },
            { fdi: 36, startAge: 6, endAge: 7, en: { name: "Mandibular Left First Molar" }, ar: { name: "الرحى الأولى السفلية اليسرى" } },
            { fdi: 37, startAge: 11, endAge: 13, en: { name: "Mandibular Left Second Molar" }, ar: { name: "الرحى الثانية السفلية اليسرى" } },
            { fdi: 38, startAge: 17, endAge: 21, en: { name: "Mandibular Left Third Molar" }, ar: { name: "الرحى الثالثة السفلية اليسرى (ضرس العقل)" } }
        ]
    };

    const primaryEruption = {
        upper: [
            { fdi: 55, startAge: 2.08, endAge: 2.75, en: { name: "Primary Maxillary Right Second Molar" }, ar: { name: "الرحى اللبنية الثانية العلوية اليمنى" } },
            { fdi: 54, startAge: 1.08, endAge: 1.58, en: { name: "Primary Maxillary Right First Molar" }, ar: { name: "الرحى اللبنية الأولى العلوية اليمنى" } },
            { fdi: 53, startAge: 1.33, endAge: 1.83, en: { name: "Primary Maxillary Right Canine" }, ar: { name: "الناب اللبني العلوي الأيمن" } },
            { fdi: 52, startAge: 0.75, endAge: 1.08, en: { name: "Primary Maxillary Right Lateral Incisor" }, ar: { name: "الرباعية اللبنية العلوية اليمنى" } },
            { fdi: 51, startAge: 0.67, endAge: 1.0, en: { name: "Primary Maxillary Right Central Incisor" }, ar: { name: "الثنية اللبنية العلوية اليمنى" } },
            { fdi: 61, startAge: 0.67, endAge: 1.0, en: { name: "Primary Maxillary Left Central Incisor" }, ar: { name: "الثنية اللبنية العلوية اليسرى" } },
            { fdi: 62, startAge: 0.75, endAge: 1.08, en: { name: "Primary Maxillary Left Lateral Incisor" }, ar: { name: "الرباعية اللبنية العلوية اليسرى" } },
            { fdi: 63, startAge: 1.33, endAge: 1.83, en: { name: "Primary Maxillary Left Canine" }, ar: { name: "الناب اللبني العلوي الأيسر" } },
            { fdi: 64, startAge: 1.08, endAge: 1.58, en: { name: "Primary Maxillary Left First Molar" }, ar: { name: "الرحى اللبنية الأولى العلوية اليسرى" } },
            { fdi: 65, startAge: 2.08, endAge: 2.75, en: { name: "Primary Maxillary Left Second Molar" }, ar: { name: "الرحى اللبنية الثانية العلوية اليسرى" } }
        ],
        lower: [
            { fdi: 85, startAge: 1.92, endAge: 2.58, en: { name: "Primary Mandibular Right Second Molar" }, ar: { name: "الرحى اللبنية الثانية السفلية اليمنى" } },
            { fdi: 84, startAge: 1.17, endAge: 1.5, en: { name: "Primary Mandibular Right First Molar" }, ar: { name: "الرحى اللبنية الأولى السفلية اليمنى" } },
            { fdi: 83, startAge: 1.42, endAge: 1.92, en: { name: "Primary Mandibular Right Canine" }, ar: { name: "الناب اللبني السفلي الأيمن" } },
            { fdi: 82, startAge: 0.83, endAge: 1.33, en: { name: "Primary Mandibular Right Lateral Incisor" }, ar: { name: "الرباعية اللبنية السفلية اليمنى" } },
            { fdi: 81, startAge: 0.5, endAge: 0.83, en: { name: "Primary Mandibular Right Central Incisor" }, ar: { name: "الثنية اللبنية السفلية اليمنى" } },
            { fdi: 71, startAge: 0.5, endAge: 0.83, en: { name: "Primary Mandibular Left Central Incisor" }, ar: { name: "الثنية اللبنية السفلية اليسرى" } },
            { fdi: 72, startAge: 0.83, endAge: 1.33, en: { name: "Primary Mandibular Left Lateral Incisor" }, ar: { name: "الرباعية اللبنية السفلية اليسرى" } },
            { fdi: 73, startAge: 1.42, endAge: 1.92, en: { name: "Primary Mandibular Left Canine" }, ar: { name: "الناب اللبني السفلي الأيسر" } },
            { fdi: 74, startAge: 1.17, endAge: 1.5, en: { name: "Primary Mandibular Left First Molar" }, ar: { name: "الرحى اللبنية الأولى السفلية اليسرى" } },
            { fdi: 75, startAge: 1.92, endAge: 2.58, en: { name: "Primary Mandibular Left Second Molar" }, ar: { name: "الرحى اللبنية الثانية السفلية اليسرى" } }
        ]
    };

    // Elements
    const ageSlider = document.getElementById('age-slider');
    const ageDisplayText = document.getElementById('age-display-text');
    const dentitionPhaseBadge = document.getElementById('dentition-phase-badge');
    const upperRowContainer = document.getElementById('eruption-upper-row');
    const lowerRowContainer = document.getElementById('eruption-lower-row');
    const milestoneText = document.getElementById('developmental-milestone-text');
    const expectedTeethCount = document.getElementById('expected-teeth-count');
    const eruptingTeethList = document.getElementById('erupting-teeth-list');

    // Run setup
    function init() {
        calculateEruption(parseFloat(ageSlider.value));

        ageSlider.addEventListener('input', (e) => {
            const age = parseFloat(e.target.value);
            calculateEruption(age);
        });

        // Language toggle listener
        document.addEventListener('DentalHubLangChanged', () => {
            calculateEruption(parseFloat(ageSlider.value));
        });
    }

    // Core eruption math
    function calculateEruption(age) {
        const lang = document.documentElement.getAttribute('lang') || 'en';

        // 1. Format age text
        const years = Math.floor(age);
        const months = Math.round((age - years) * 12);
        
        if (lang === 'ar') {
            ageDisplayText.textContent = `${years} سنة، ${months} شهر`;
        } else {
            ageDisplayText.textContent = `${years} Year${years !== 1 ? 's' : ''}, ${months} Month${months !== 1 ? 's' : ''}`;
        }

        // 2. Identify Phase and determine milestones
        let phase = '';
        let milestone = '';
        let showPrimaryLayout = true;

        if (age < 0.5) {
            if (lang === 'ar') {
                phase = 'مرحلة ما قبل بزوغ الأسنان';
                milestone = "المريض في مرحلة خلو الأسنان الرضيعة. لم تبزغ أي أسنان بعد، على الرغم من أن تيجان الأسنان اللبنية قد تكون كاملة التكوين وتتكلس داخل عظم فك الطفل.";
            } else {
                phase = 'Pre-Dentition';
                milestone = "The patient is in the edentulous stage. No teeth have emerged yet, though primary tooth crowns are fully formed and calcifying inside the alveolar jaw bones.";
            }
            showPrimaryLayout = true;
        } else if (age < 6.0) {
            if (lang === 'ar') {
                phase = 'مرحلة الأسنان اللبنية';
                milestone = "الأسنان المؤقتة تبزغ بنشاط. بحلول سن 2.5 إلى 3 سنوات، تكون الأسنان اللبنية العشرين قد ظهرت بالكامل وأخذت موضعها الوظيفي لتسهيل تناول الأكل والتحدث.";
            } else {
                phase = 'Primary Dentition';
                milestone = "Deciduous (primary) teeth are actively erupting. By age 2.5 to 3 years, all 20 primary teeth are typically fully erupted and in active occlusion, supporting early chewing and vocalization.";
            }
            showPrimaryLayout = true;
        } else if (age < 12.0) {
            if (lang === 'ar') {
                phase = 'مرحلة الأسنان المختلطة';
                milestone = "مرحلة انتقالية هامة. تسقط الأسنان اللبنية تدريجياً لتحل محلها الأسنان الدائمة. تنشط جذور الأسنان اللبنية في الذوبان وتصبح مقلقلة بفعل قوى بزوغ الأسنان الدائمة.";
            } else {
                phase = 'Mixed Dentition';
                milestone = "A transitional phase where deciduous teeth are shed as permanent teeth erupt. Eruptive forces of the adult teeth cause resorption of baby teeth roots, making them loose. Dental hygiene is critical due to crowded teeth.";
            }
            showPrimaryLayout = false;
        } else {
            if (lang === 'ar') {
                phase = 'مرحلة الأسنان الدائمة';
                milestone = "سقطت كافة الأسنان اللبنية. تكتمل الأسنان الدائمة (28 سناً) باستثناء أضراس العقل (الرحى الثالثة) التي تبزغ عادة بين سن 17 و 21 عاماً.";
            } else {
                phase = 'Permanent Dentition';
                milestone = "All primary teeth have been shed. The permanent dentition is complete except for third molars (wisdom teeth), which typically begin emerging around ages 17-21, if present.";
            }
            showPrimaryLayout = false;
        }

        dentitionPhaseBadge.textContent = phase;
        milestoneText.textContent = milestone;

        // 3. Layout Rendering & Status evaluations
        upperRowContainer.innerHTML = '';
        lowerRowContainer.innerHTML = '';

        if (showPrimaryLayout) {
            upperRowContainer.className = "tooth-row primary-row";
            lowerRowContainer.className = "tooth-row primary-row";
        } else {
            upperRowContainer.className = "tooth-row";
            lowerRowContainer.className = "tooth-row";
        }

        const dataSet = showPrimaryLayout ? primaryEruption : permanentEruption;
        let eruptedCount = 0;
        let eruptingList = [];

        // Upper Arch
        dataSet.upper.forEach(tooth => {
            const status = evaluateStatus(tooth, age);
            if (status === 'erupted') eruptedCount++;
            if (status === 'erupting') {
                const name = lang === 'ar' ? tooth.ar.name : tooth.en.name;
                eruptingList.push(name);
            }

            const toothEl = createToothBox(tooth.fdi, status);
            upperRowContainer.appendChild(toothEl);
        });

        // Lower Arch
        dataSet.lower.forEach(tooth => {
            const status = evaluateStatus(tooth, age);
            if (status === 'erupted') eruptedCount++;
            if (status === 'erupting') {
                const name = lang === 'ar' ? tooth.ar.name : tooth.en.name;
                eruptingList.push(name);
            }

            const toothEl = createToothBox(tooth.fdi, status);
            lowerRowContainer.appendChild(toothEl);
        });

        // 4. Output Sidebar Stats
        expectedTeethCount.textContent = eruptedCount;
        
        eruptingTeethList.innerHTML = '';
        if (eruptingList.length > 0) {
            eruptingList.forEach(name => {
                const item = document.createElement('div');
                item.style.display = 'flex';
                item.style.alignItems = 'center';
                item.style.gap = '0.5rem';
                item.innerHTML = `<span style="display: inline-block; width: 6px; height: 6px; background-color: var(--color-warning); border-radius: 50%;"></span> ${name}`;
                eruptingTeethList.appendChild(item);
            });
        } else {
            eruptingTeethList.textContent = lang === 'ar' ? 'لا توجد أسنان تبزغ بنشاط في هذا العمر.' : 'No teeth actively erupting at this exact age range.';
        }
    }

    // Helper: evaluate status
    function evaluateStatus(tooth, age) {
        if (age < tooth.startAge) {
            return 'absent';
        } else if (age >= tooth.startAge && age <= tooth.endAge) {
            return 'erupting';
        } else {
            return 'erupted';
        }
    }

    // Helper: draw visual box
    function createToothBox(label, status) {
        const div = document.createElement('div');
        div.className = 'tooth-item';
        div.textContent = label;

        if (status === 'erupted') {
            div.style.backgroundColor = 'var(--color-success)';
            div.style.color = '#ffffff';
            div.style.borderColor = 'var(--color-success)';
        } else if (status === 'erupting') {
            div.style.backgroundColor = 'var(--color-warning)';
            div.style.color = '#000000';
            div.style.borderColor = 'var(--color-warning)';
            div.style.animation = 'pulse 1.5s infinite alternate';
        } else {
            div.style.opacity = '0.35';
        }

        return div;
    }

    // Inject CSS keyframes for erupting pulsing if not already exists
    if (!document.getElementById('erupting-pulse-keyframes')) {
        const styleSheet = document.createElement("style");
        styleSheet.id = 'erupting-pulse-keyframes';
        styleSheet.innerText = `
            @keyframes pulse {
                0% { transform: scale(1); }
                100% { transform: scale(1.06); box-shadow: 0 0 10px rgba(245, 158, 11, 0.4); }
            }
        `;
        document.head.appendChild(styleSheet);
    }

    init();
})();
