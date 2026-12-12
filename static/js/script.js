
const picker = document.getElementById("audio-file");
const preview = document.getElementById("audio-preview");
const player = document.getElementById("audio-player");
const previewName = document.getElementById("preview-file-name");
const fileName = document.getElementById("file-name");

let audioURL = null;

if (picker) {
    picker.addEventListener("change", () => {
        const file = picker.files[0];

        if (file) {
            if (audioURL) URL.revokeObjectURL(audioURL);

            audioURL = URL.createObjectURL(file);
            player.src = audioURL;
            previewName.textContent = file.name;
            fileName.textContent = file.name;
            preview.style.display = "block";
        } else {
            player.removeAttribute("src");
            preview.style.display = "none";
            fileName.textContent = "هنوز فایلی انتخاب نشده";
        }
    });
}

const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
    item.addEventListener("click", function () {
        navItems.forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");
    });
});


const translations = {
    "داشبورد": "Dashboard",
    "نمای کلی": "Overview",
    "ویژگی‌های حوزه زمان": "Time-Domain Features",
    "ویژگی‌های حوزه فرکانس": "Frequency-Domain Features",
    "ویژگی‌های حوزه زمان-فرکانس": "Time-Frequency Features",
    "آزمایشگاه تحلیل صوت": "Audio Analysis Lab",
    "فایل صوتی‌تان را بارگذاری کنید و ویژگی‌های سیگنال را ببینید.": "Upload an audio file and explore its signal features.",
    "شروع تحلیل جدید": "Start New Analysis",
    "یک فایل صوتی انتخاب کنید تا ویژگی‌های آن استخراج و نمایش داده شوند.": "Choose an audio file to extract and display its features.",
    "فرمت‌های مجاز: WAV، MP3، M4A، FLAC، OGG، AAC · حداکثر ۳۰ مگابایت": "Supported formats: WAV, MP3, M4A, FLAC, OGG, AAC · Maximum 30 MB",
    "انتخاب فایل صوتی": "Choose Audio File",
    "هنوز فایلی انتخاب نشده": "No file selected yet",
    "تحلیل فایل صوتی": "Analyze Audio File ",
    "فایل انتخاب‌شده": "Selected File",
    "نتیجه تحلیل فایل": "File Analysis Results",
    "مدت زمان": "Duration",
    "ثانیه": "seconds",
    "نرخ نمونه‌برداری": "Sample Rate",
    "تعداد نمونه‌ها": "Number of Samples",
    "کانال تحلیل": "Audio Channel",
    "ویژگی‌های حوزه زمان": "Time-Domain Features",
    "رفتار دامنه سیگنال در طول زمان": "Signal amplitude behavior over time",
    "شدت انرژی": "Energy Level",
    "میانگین انرژی کوتاه‌مدت سیگنال را نشان می‌دهد. مقدار بالاتر معمولاً به دامنه یا انرژی بیشتر اشاره دارد.": "Represents the short-term average energy of the signal. Higher values generally indicate greater amplitude or energy.",
    "کمینه ": "Min ",
    "بیشینه ": "Max ",
    "نرخ عبور از صفر": "Zero Crossing Rate",
    "نرخ عبور سیگنال از صفر را اندازه می‌گیرد. مقدار بیشتر می‌تواند با مؤلفه‌های پرفرکانس یا نویز همراه باشد.": "Measures how often the signal crosses zero. Higher values may be associated with high-frequency components or noise.",
    "مرکز زمانی انرژی": "Temporal Energy Center",
    "نقطه تعادل انرژی در محور زمان است و نشان می‌دهد انرژی صوت در کدام بخش زمانی متمرکزتر است.": "The balance point of energy over time, indicating where audio energy is more concentrated.",
    "بیشینه دامنه": "Maximum Amplitude",
    "بیشترین قدرمطلق دامنه نمونه‌های سیگنال را نشان می‌دهد و بیانگر بیشترین دامنه ثبت‌شده در صوت است.": "Represents the maximum absolute amplitude among the signal samples.",
    "نسبت قله به RMS": "Peak-to-RMS Ratio",
    "نسبت بیشترین دامنه سیگنال به مقدار RMS کل آن است و میزان برجستگی قله‌های دامنه را توصیف می‌کند.": "Measures the ratio of peak amplitude to the overall RMS value, describing the prominence of signal peaks.",
    "پوش دامنه و تغییرات شدت سیگنال در طول زمان": "Amplitude envelope and signal intensity changes over time",
    "دامنه": "Amplitude",
    "RMS در طول زمان": "RMS Over Time",
    "ZCR در طول زمان": "ZCR Over Time",
    "توزیع انرژی در فرکانس‌های مختلف": "Energy distribution across different frequencies",
    "مرکز طیف": "Spectral Center",
    "مرکز ثقل طیف فرکانسی است و معمولاً به‌عنوان شاخصی از روشنایی صوت استفاده می‌شود.": "The center of gravity of the frequency spectrum, often used as an indicator of audio brightness.",
    "پهنای طیف": "Spectral Width",
    "میزان پراکندگی انرژی فرکانسی پیرامون مرکز طیف را نشان می‌دهد.": "Measures the spread of frequency energy around the spectral centroid.",
    "تضاد طیفی": "Spectral Contrast",
    "اختلاف میان قله‌ها و دره‌های انرژی در باندهای فرکانسی را توصیف می‌کند.": "Describes the difference between spectral peaks and valleys across frequency bands.",
    "نقطه افت طیفی": "Spectral Rolloff",
    "فرکانسی را نشان می‌دهد که درصد مشخصی از انرژی طیف پایین‌تر از آن قرار دارد.": "Represents the frequency below which a specified percentage of the total spectral energy is concentrated.",
    "تختی طیف": "Spectral Flatness",
    "میزان تخت یا پراکنده بودن طیف فرکانسی را اندازه‌گیری می‌کند. مقادیر بالاتر معمولاً نشان‌دهنده طیف نویزی‌تر هستند.": "Measures how flat or noise-like the frequency spectrum is. Higher values generally indicate a more noise-like spectrum.",
    "Spectral Rolloff در طول زمان": "Spectral Rolloff Over Time",
    "Spectral Flatness در طول زمان": "Spectral Flatness Over Time",
    "Spectral Centroid در طول زمان": "Spectral Centroid Over Time",
    "Spectral Bandwidth در طول زمان": "Spectral Bandwidth Over Time",
    "Spectral Contrast در باندهای مختلف": "Spectral Contrast Across Frequency Bands",
    "هر خط نمایانگر یک باند فرکانسی است.": "Each line represents a frequency band.",
    "ویژگی‌های زمان ـ فرکانس": "Time-Frequency Features",
    "نمایش تغییر ویژگی‌های طیفی در طول زمان": "Visualization of spectral feature changes over time",
    "نمایش ۱۳ ضریب MFCC در فریم‌های متوالی صوت": "Visualization of 13 MFCC coefficients across consecutive audio frames",
    "ضرایب MFCC خلاصه‌ای فشرده از شکل طیف هستند و الگوی کلی آن‌ها برای تحلیل و مقایسه استفاده می‌شود.": "MFCC coefficients provide a compact representation of the spectral shape. Their overall patterns are used for analysis and comparison.",
    "آماده‌ی بررسی سیگنال هستیم": "Ready to Explore Your Audio",
    "بعد از انتخاب فایل، نمودارها و مقادیر ویژگی‌ها در همین صفحه نمایش داده می‌شوند.": "After selecting a file, its charts and feature values will appear here.",
    "مقدار": "Value",
    "زمان (ثانیه)": "Time (seconds)",
    "ضریب": "Coefficient",
    "صوت‌نگار": "SoatNegar",
    "تحلیل فایل": "File Analysis",
    "آزمایشگاه تحلیل صوت": "Audio Analysis Lab",
    "کمینه": "Minimum",
    "بیشینه": "Maximum"
};

const originalTexts = new Map();

function changeLanguage(language) {
    const isEnglish = language === "en";

    document.documentElement.lang = isEnglish ? "en" : "fa";
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";

    document.title = isEnglish
        ? "Audio Analysis Lab"
        : "آزمایشگاه تحلیل صوت";

    document.querySelectorAll("[data-fa][data-en]").forEach(element => {
        element.textContent = isEnglish ? element.dataset.en : element.dataset.fa;
    });

    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
    );

    let node;

    while (node = walker.nextNode()) {
        const parent = node.parentElement;

        if (parent.closest("[data-fa][data-en]")) continue;

        if (!originalTexts.has(node)) {
            originalTexts.set(node, node.textContent);
        }

        const original = originalTexts.get(node);
        const trimmed = original.trim();

        if (isEnglish && translations[trimmed]) {
            node.textContent = original.replace(trimmed, translations[trimmed]);
        } else if (!isEnglish) {
            node.textContent = original;
        }
    }

    document.getElementById("language-toggle").textContent =
        isEnglish ? "فارسی" : "English";

    document.body.classList.toggle("english-mode", isEnglish);

    localStorage.setItem("audio-lab-language", language);

    if (typeof Plotly !== "undefined" && document.getElementById("rms-chart")) {
        const axisUpdates = {
            "xaxis.title.text": isEnglish ? "Time (seconds)" : "زمان (ثانیه)",
            "yaxis.title.text": isEnglish ? "Value" : "مقدار"
        };

        [
            "envelope-chart",
            "rms-chart",
            "zcr-chart",
            "centroid-chart",
            "bandwidth-chart",
            "contrast-chart",
            "rolloff-chart",
            "flatness-chart"
        ].forEach(id => {
            const chart = document.getElementById(id);
            if (chart && chart.data) {
                Plotly.relayout(chart, axisUpdates);
            }
        });

        const mfccChart = document.getElementById("mfcc-chart");

        if (mfccChart && mfccChart.data) {
            Plotly.relayout(mfccChart, {
                "xaxis.title.text": isEnglish ? "Time (seconds)" : "زمان (ثانیه)",
                "yaxis.title.text": isEnglish ? "Coefficient" : "ضریب"
            });

            Plotly.restyle(mfccChart, {
                "colorbar.title.text": isEnglish ? "Value" : "مقدار"
            }, [0]);
        }

        const contrastChart = document.getElementById("contrast-chart");

        if (contrastChart && contrastChart.data) {
            Plotly.restyle(
                contrastChart,
                {
                    name: isEnglish
                        ? contrastChart.data.map((_, i) => `Band ${i + 1}`)
                        : contrastChart.data.map((_, i) => `باند ${i + 1}`)
                }
            );
        }
    }
}

document.getElementById("language-toggle").addEventListener("click", () => {
    const currentLanguage = document.documentElement.lang;
    changeLanguage(currentLanguage === "fa" ? "en" : "fa");
});

const savedLanguage = localStorage.getItem("audio-lab-language") || "fa";
changeLanguage(savedLanguage);
