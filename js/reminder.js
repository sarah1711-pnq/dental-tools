// Dental Tools Hub - Appointment Reminder Generator Javascript (Bilingual Version)

(function() {
    const reminderForm = document.getElementById('reminder-form');
    const procedureSelect = document.getElementById('procedure-select');
    const customProcedureGroup = document.getElementById('custom-procedure-group');
    
    const previewContainer = document.getElementById('preview-container');
    const reminderOutputText = document.getElementById('reminder-output-text');
    const actionButtonsWrap = document.getElementById('action-buttons-wrap');
    
    const copyBtn = document.getElementById('copy-clipboard-btn');
    const whatsappBtn = document.getElementById('whatsapp-btn');
    
    let generatedMessageText = '';
    let formSubmittedOnce = false;

    function init() {
        // Toggle custom procedure input field
        procedureSelect.addEventListener('change', (e) => {
            if (e.target.value === 'custom') {
                customProcedureGroup.style.display = 'block';
                document.getElementById('custom-procedure').setAttribute('required', 'true');
            } else {
                customProcedureGroup.style.display = 'none';
                document.getElementById('custom-procedure').removeAttribute('required');
            }
        });

        // Submit form
        reminderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formSubmittedOnce = true;
            generateMessage();
        });

        // Copy button trigger
        copyBtn.addEventListener('click', () => {
            if (!generatedMessageText) return;
            const lang = document.documentElement.getAttribute('lang') || 'en';

            navigator.clipboard.writeText(generatedMessageText)
                .then(() => {
                    const successToast = lang === 'ar' ? 'تم نسخ رسالة التذكير!' : 'Reminder copied to clipboard!';
                    window.DentalHub.showToast(successToast, 'success');
                    
                    // Temporary button state change
                    const originalText = copyBtn.innerHTML;
                    const copiedLabel = lang === 'ar' ? 'تم النسخ!' : 'Copied!';
                    copyBtn.innerHTML = `
                        <svg style="width: 16px; height: 16px; fill: var(--color-success);" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                        ${copiedLabel}
                    `;
                    setTimeout(() => {
                        copyBtn.innerHTML = originalText;
                    }, 2000);
                })
                .catch(() => {
                    const errorToast = lang === 'ar' ? 'فشل نسخ النص. يرجى النسخ يدوياً.' : 'Failed to copy text. Please select and copy manually.';
                    window.DentalHub.showToast(errorToast, 'error');
                });
        });

        // WhatsApp trigger
        whatsappBtn.addEventListener('click', () => {
            if (!generatedMessageText) return;
            const encodedText = encodeURIComponent(generatedMessageText);
            const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedText}`;
            window.open(whatsappUrl, '_blank');
        });

        // Language toggle listener to regenerate message with active locale
        document.addEventListener('DentalHubLangChanged', () => {
            if (formSubmittedOnce) {
                generateMessage();
            } else {
                clearPreviewPlaceholder();
            }
        });
    }

    function generateMessage() {
        const lang = document.documentElement.getAttribute('lang') || 'en';

        const patName = document.getElementById('pat-name').value.trim();
        const clinicName = document.getElementById('clinic-name').value.trim();
        const aptDateVal = document.getElementById('apt-date').value;
        const aptTimeVal = document.getElementById('apt-time').value;
        const docNameVal = document.getElementById('doc-name').value.trim();
        const phone = document.getElementById('clinic-phone').value.trim();
        const tone = document.getElementById('reminder-tone').value;

        // Default doctor name translation
        let docName = docNameVal;
        if (!docName) {
            docName = lang === 'ar' ? 'الأخصائي المعالج' : 'Dental Specialist';
        }

        // Determine Procedure name
        let procedure = '';
        if (procedureSelect.value === 'custom') {
            procedure = document.getElementById('custom-procedure').value.trim() || (lang === 'ar' ? 'إجراء طبي مقرر' : 'Scheduled Procedure');
        } else {
            // Get selected option text
            const selectedOpt = procedureSelect.options[procedureSelect.selectedIndex].text;
            // Split by '/' if it contains both languages
            if (selectedOpt.includes('/')) {
                const parts = selectedOpt.split('/');
                procedure = lang === 'ar' ? parts[1].trim() : parts[0].trim();
            } else {
                procedure = selectedOpt;
            }
        }

        // Format Date based on active language
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateLocale = lang === 'ar' ? 'ar-EG' : 'en-US';
        const formattedDate = new Date(aptDateVal).toLocaleDateString(dateLocale, dateOptions);

        // Format Time (12h clock)
        const timeSplit = aptTimeVal.split(':');
        let hours = parseInt(timeSplit[0]);
        const minutes = timeSplit[1];
        
        let ampm = '';
        if (lang === 'ar') {
            ampm = hours >= 12 ? 'مساءً' : 'صباحاً';
        } else {
            ampm = hours >= 12 ? 'PM' : 'AM';
        }
        
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        const formattedTime = `${hours}:${minutes} ${ampm}`;

        // Construct reminder text depending on Tone and Language
        if (lang === 'ar') {
            if (tone === 'professional') {
                generatedMessageText = `عزيزي(ة) ${patName}،\n\nنود تذكيرك بموعد عيادة الأسنان القادم لإجراء (${procedure}) في ${clinicName}.\n\n📅 التاريخ: ${formattedDate}\n⏰ الوقت: ${formattedTime}\n👨‍⚕️ الطبيب المعالج: ${docName}\n\nإذا كنت بحاجة إلى إعادة الجدولة أو لديك أي استفسار، يرجى الاتصال بنا على الرقم ${phone}.\n\nمع الشكر،\nإدارة ${clinicName}`;
            } else if (tone === 'casual') {
                generatedMessageText = `مرحباً ${patName}! 😊\n\nتذكير لطيف بموعد زيارتك لعيادة الأسنان لإجراء (${procedure}) في ${clinicName}.\n\n📅 التاريخ: ${formattedDate}\n⏰ الوقت: ${formattedTime}\n👨‍⚕️ الطبيب: ${docName}\n\nنحن بانتظارك! إذا كان لديك أي سؤال، تواصل معنا على ${phone}.\n\nطاب يومك،\nفريق ${clinicName}`;
            } else if (tone === 'urgent') {
                generatedMessageText = `🚨 إشعار سريري هام: تأكيد موعد عيادة الأسنان\n\nالمريض: ${patName}\nالعيادة: ${clinicName}\nالإجراء الطبي: ${procedure}\n\n📅 التاريخ: ${formattedDate}\n⏰ الوقت: ${formattedTime}\n👨‍⚕️ الطبيب المعالج: ${docName}\n\nتعليمات هامة قبل الحضور:\n- يرجى الحضور قبل الموعد بـ 10 دقائق لتحديث الملف الصحي.\n- يرجى إبلاغنا على الرقم ${phone} فوراً إذا كنت تعاني من حمى أو أعراض إنفلونزا، أو إذا كنت بحاجة إلى مضاد حيوي وقائي قبل العلاج.\n\nلإعادة جدولة هذا الموعد، اتصل بنا على ${phone} قبل 24 ساعة على الأقل.`;
            }
        } else {
            if (tone === 'professional') {
                generatedMessageText = `Dear ${patName},\n\nThis is a friendly reminder of your upcoming dental appointment for ${procedure} at ${clinicName}.\n\n📅 Date: ${formattedDate}\n⏰ Time: ${formattedTime}\n👨‍⚕️ Provider: ${docName}\n\nIf you need to reschedule or have questions, please call us at ${phone}.\n\nThank you,\nThe Team at ${clinicName}`;
            } else if (tone === 'casual') {
                generatedMessageText = `Hi ${patName}! 😊\n\nJust a quick note to remind you about your dental visit for ${procedure} at ${clinicName}!\n\n📅 Date: ${formattedDate}\n⏰ Time: ${formattedTime}\n👨‍⚕️ Dentist: ${docName}\n\nWe look forward to seeing you! If you need to make changes, give us a shout at ${phone}.\n\nWarmly,\n${clinicName} Team`;
            } else if (tone === 'urgent') {
                generatedMessageText = `⚠️ CLINICAL NOTICE: Appointment Confirmation Required\n\nPatient: ${patName}\nClinic: ${clinicName}\nProcedure: ${procedure}\n\n📅 Date: ${formattedDate}\n⏰ Time: ${formattedTime}\n👨‍⚕️ Provider: ${docName}\n\nPre-op Guidelines:\n- Please arrive 10 minutes prior to complete health documents.\n- Advise the clinic at ${phone} immediately if you experience fever, cold symptoms, or require antibiotic pre-medication.\n\nTo change this session, call ${phone} at least 24 hours prior.`;
            }
        }

        // Output and render
        reminderOutputText.textContent = generatedMessageText;
        actionButtonsWrap.style.display = 'flex';
        
        const successToast = lang === 'ar' ? 'تم توليد رسالة التذكير!' : 'Reminder message generated!';
        window.DentalHub.showToast(successToast, 'success');
    }

    function clearPreviewPlaceholder() {
        const lang = document.documentElement.getAttribute('lang') || 'en';
        if (lang === 'ar') {
            reminderOutputText.textContent = "املأ نموذج بيانات المريض واضغط على 'توليد نص الرسالة' لمعاينة نص التذكير وتصديره.";
        } else {
            reminderOutputText.textContent = "Fill out the patient details form and click 'Generate Message' to preview and export the reminder text.";
        }
        actionButtonsWrap.style.display = 'none';
    }

    init();
})();
