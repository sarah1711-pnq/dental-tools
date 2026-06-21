// Dental Tools Hub - BMI Calculator Javascript (Bilingual Version)

(function() {
    let activeUnit = 'metric'; // 'metric' or 'imperial'
    let currentBmiValue = null;

    // Elements
    const metricBtn = document.getElementById('metric-btn');
    const imperialBtn = document.getElementById('imperial-btn');
    const metricInputs = document.getElementById('metric-inputs');
    const imperialInputs = document.getElementById('imperial-inputs');
    const bmiForm = document.getElementById('bmi-form');

    // Result card elements
    const resultCard = document.getElementById('bmi-result-card');
    const resultBmiVal = document.getElementById('result-bmi-val');
    const resultBmiCategory = document.getElementById('result-bmi-category');
    const resultBmiGauge = document.getElementById('result-bmi-gauge');
    const clinicalAdviceText = document.getElementById('clinical-advice-text');

    function init() {
        // Toggle unit tabs
        metricBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (activeUnit === 'metric') return;
            activeUnit = 'metric';
            metricBtn.classList.add('active');
            imperialBtn.classList.remove('active');
            metricInputs.style.display = 'flex';
            imperialInputs.style.display = 'none';
            resultCard.style.display = 'none';
            currentBmiValue = null;
        });

        imperialBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (activeUnit === 'imperial') return;
            activeUnit = 'imperial';
            imperialBtn.classList.add('active');
            metricBtn.classList.remove('active');
            metricInputs.style.display = 'none';
            imperialInputs.style.display = 'flex';
            resultCard.style.display = 'none';
            currentBmiValue = null;
        });

        // Form Submit
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();
            calculateBMI();
        });

        // Listen to language change to re-translate output
        document.addEventListener('DentalHubLangChanged', () => {
            if (currentBmiValue !== null) {
                displayResult(currentBmiValue);
            }
        });
    }

    function calculateBMI() {
        let weight, heightCm, bmi;
        const lang = document.documentElement.getAttribute('lang') || 'en';
        
        if (activeUnit === 'metric') {
            const weightKg = parseFloat(document.getElementById('weight-metric').value);
            const height = parseFloat(document.getElementById('height-metric').value);

            if (!weightKg || !height || weightKg <= 0 || height <= 0) {
                const errorMsg = lang === 'ar' ? 'يرجى إدخال قيم وزن وطول صحيحة.' : 'Please enter valid weight and height metrics.';
                window.DentalHub.showToast(errorMsg, 'error');
                return;
            }

            const heightM = height / 100;
            bmi = weightKg / (heightM * heightM);
        } else {
            const weightLbs = parseFloat(document.getElementById('weight-imperial').value);
            const heightFt = parseInt(document.getElementById('height-ft').value) || 0;
            const heightIn = parseInt(document.getElementById('height-in').value) || 0;

            if (!weightLbs || weightLbs <= 0 || (heightFt <= 0 && heightIn <= 0)) {
                const errorMsg = lang === 'ar' ? 'يرجى إدخال قياسات وزن وطول صحيحة.' : 'Please enter valid weight and height measurements.';
                window.DentalHub.showToast(errorMsg, 'error');
                return;
            }

            const totalHeightInches = (heightFt * 12) + heightIn;
            if (totalHeightInches <= 0) return;

            bmi = (weightLbs * 703) / (totalHeightInches * totalHeightInches);
        }

        currentBmiValue = bmi;
        displayResult(bmi);
    }

    function displayResult(bmi) {
        const lang = document.documentElement.getAttribute('lang') || 'en';
        const roundedBmi = Math.round(bmi * 10) / 10;
        resultBmiVal.textContent = roundedBmi;

        // Categories & Gauges Setup
        let category = '';
        let advice = '';
        let gaugeColor = '';
        let fillPercent = 0;

        // Calculate gauge percentage (min 15, max 40 scale)
        fillPercent = ((roundedBmi - 15) / (40 - 15)) * 100;
        fillPercent = Math.max(0, Math.min(100, fillPercent)); // clamp between 0 and 100%

        if (roundedBmi < 18.5) {
            gaugeColor = '#38bdf8'; // Blue
            if (lang === 'ar') {
                category = 'نقص الوزن';
                advice = '⚠️ المريض يعاني من نقص الوزن. يرجى فحص احتمالات سوء التغذية التي قد تضعف كثافة عظام فك الأسنان وتؤخر التئام الجروح بعد الجراحة. يوصى بتقديم استشارات غذائية.';
            } else {
                category = 'Underweight';
                advice = '⚠️ Patient is Underweight. Screen for eating disorders or nutritional deficiencies that can compromise alveolar bone density and delay post-surgical healing. Consider nutritional advice referrals.';
            }
        } else if (roundedBmi >= 18.5 && roundedBmi <= 24.9) {
            gaugeColor = 'var(--color-success)'; // Green
            if (lang === 'ar') {
                category = 'وزن طبيعي';
                advice = '✅ الوزن في الحدود الطبيعية. المخاطر الجهازية لطب الأسنان المرتبطة بالوزن ضئيلة. تنطبق الإرشادات السريرية القياسية.';
            } else {
                category = 'Normal Weight';
                advice = '✅ Healthy range. Systemic dental risks associated with weight are minimal. Standard clinical guidelines apply.';
            }
        } else if (roundedBmi >= 25.0 && roundedBmi <= 29.9) {
            gaugeColor = 'var(--color-warning)'; // Yellow/Orange
            if (lang === 'ar') {
                category = 'وزن زائد';
                advice = '⚠️ المريض يعاني من زيادة الوزن. يوصى بمراقبة ضغط الدم قبل العمليات الجراحية. هناك ارتباط طفيف بالالتهابات الجهازية، لكن الإرشادات السريرية العامة تنطبق.';
            } else {
                category = 'Overweight';
                advice = '⚠️ Patient is Overweight. Monitor blood pressure prior to surgical procedures. Slight systemic inflammatory link, but general clinical guidelines apply.';
            }
        } else {
            gaugeColor = 'var(--color-danger)'; // Red
            if (lang === 'ar') {
                category = 'سمنة مفرطة';
                advice = '🚨 تنبيه سريري: سمنة مفرطة. خطر محتمل لانسداد مجرى الهواء البلعومي تحت التخدير أو التسكين العميق. ترفع السيتوكينات الالتهابية من معدل ذوبان عظام دعم الأسنان. احسب حد الجرعة للتخدير بدقة بناءً على الوزن.';
            } else {
                category = 'Obese';
                advice = '🚨 Clinical Alert: Obese range. Potential airway restriction risk under deep sedation/GA. Systemic adipokines raise periodontal bone resorption rates. Adjust epinephrine-based anesthetic limits carefully based on actual weight.';
            }
        }

        resultBmiCategory.textContent = category;
        resultBmiCategory.style.color = gaugeColor;
        clinicalAdviceText.innerHTML = advice;
        
        resultBmiGauge.style.width = `${fillPercent}%`;
        resultBmiGauge.style.backgroundColor = gaugeColor;

        // Show results box
        resultCard.style.display = 'flex';
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    init();
})();
