// Dental Tools Hub - Medical History Form Generator Javascript (Bilingual Version)

(function() {
    const medicalForm = document.getElementById('medical-history-form');
    const genderSelect = document.getElementById('pat-gender');
    const pregnantCheckbox = document.getElementById('cond-pregnant');
    const clearBtn = document.getElementById('clear-form-btn');

    function init() {
        // Form submission: Trigger system print/pdf
        medicalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const lang = document.documentElement.getAttribute('lang') || 'en';
            
            // Inform user about PDF conversion
            const infoMsg = lang === 'ar' ? 'جاري تجهيز المستند للطباعة... حدد "حفظ كملف PDF" للتصدير الرقمي.' : 'Generating document... Select "Save as PDF" to export digitally.';
            window.DentalHub.showToast(infoMsg, 'info');
            
            // Allow a tiny delay for toast to register before opening print screen
            setTimeout(() => {
                window.print();
            }, 500);
        });

        // Clear fields trigger
        clearBtn.addEventListener('click', () => {
            const lang = document.documentElement.getAttribute('lang') || 'en';
            const confirmMsg = lang === 'ar' ? 'هل أنت متأكد من مسح جميع حقول النموذج؟' : 'Are you sure you want to clear all form fields?';
            
            if (confirm(confirmMsg)) {
                medicalForm.reset();
                pregnantCheckbox.disabled = false;
                
                const clearSuccessMsg = lang === 'ar' ? 'تم مسح حقول النموذج بنجاح!' : 'Form cleared successfully!';
                window.DentalHub.showToast(clearSuccessMsg, 'info');
            }
        });

        // Gender change listener: disable pregnant checkbox for male selection
        genderSelect.addEventListener('change', (e) => {
            if (e.target.value === 'Male') {
                pregnantCheckbox.checked = false;
                pregnantCheckbox.disabled = true;
            } else {
                pregnantCheckbox.disabled = false;
            }
        });
    }

    init();
})();
