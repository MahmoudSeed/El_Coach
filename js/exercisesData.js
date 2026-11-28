/**
 * IronCoach Pro - Exercise Library with Motion Demonstrations & Smart Alternatives
 * مكتبة التمارين الشاملة بالحركات المتحركة، الأداء السليم، والتكنيك، واقتراح التمارين البديلة
 */

function buildCSectionExerciseSvg(poseKey) {
    const mats = `<line x1="28" y1="176" x2="332" y2="176" stroke="#10b981" stroke-width="4" stroke-linecap="round" opacity="0.75"/><line x1="28" y1="181" x2="332" y2="181" stroke="#334155" stroke-width="2" stroke-linecap="round"/>`;
    const defs = `
        <defs>
            <marker id="arwG" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981"/>
            </marker>
            <marker id="arwC" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#38bdf8"/>
            </marker>
            <marker id="arwR" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#fb7185"/>
            </marker>
        </defs>`;

    const bodyHookLying = `
        <circle cx="68" cy="156" r="13" fill="#e2e8f0"/>
        <line x1="84" y1="163" x2="196" y2="166" stroke="#e2e8f0" stroke-width="13" stroke-linecap="round"/>
        <polyline points="196,166 244,108 290,171" fill="none" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="290" y1="171" x2="310" y2="171" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>`;

    const scenes = {
        breathing: `
            ${mats}
            <ellipse cx="152" cy="156" rx="34" ry="8" fill="#38bdf8" fill-opacity="0.22" stroke="#38bdf8" stroke-width="2.5">
                <animate attributeName="ry" values="7;20;20;7;7" dur="6s" repeatCount="indefinite"/>
                <animate attributeName="cy" values="159;150;150;159;159" dur="6s" repeatCount="indefinite"/>
            </ellipse>
            ${bodyHookLying}
            <polyline points="92,162 104,148 116,154" fill="none" stroke="#94a3b8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="120,162 146,144 166,148" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
                <animate attributeName="points" values="120,162 146,148 166,152;120,162 146,133 166,137;120,162 146,133 166,137;120,162 146,148 166,152;120,162 146,148 166,152" dur="6s" repeatCount="indefinite"/>
            </polyline>
            <line x1="152" y1="128" x2="152" y2="96" stroke="#38bdf8" stroke-width="3" marker-end="url(#arwC)">
                <animate attributeName="opacity" values="0.25;1;0.25;0.25" dur="6s" repeatCount="indefinite"/>
            </line>
            <line x1="186" y1="138" x2="210" y2="122" stroke="#10b981" stroke-width="2.5" marker-end="url(#arwG)">
                <animate attributeName="opacity" values="0.2;1;0.2;0.2" dur="6s" repeatCount="indefinite"/>
            </line>
            <rect x="24" y="18" width="136" height="24" rx="12" fill="#0ea5e9" fill-opacity="0.18" stroke="#38bdf8" stroke-width="1"/>
            <text x="92" y="34" text-anchor="middle" fill="#7dd3fc" font-family="Cairo,sans-serif" font-size="11" font-weight="800">360° 4s IN / 6s OUT</text>`,

        kegel: `
            ${mats}
            ${bodyHookLying}
            <circle cx="192" cy="162" r="20" fill="#fb7185" fill-opacity="0.14" stroke="#fb7185" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="88" y1="169" x2="156" y2="169" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
            <rect x="198" y="20" width="138" height="78" rx="14" fill="#1e293b" stroke="#fb7185" stroke-opacity="0.55" stroke-width="1.5"/>
            <path d="M 224 42 L 234 74 Q 267 84 300 74 L 310 42" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
            <path d="M 234 74 Q 267 88 300 74" fill="none" stroke="#10b981" stroke-width="6" stroke-linecap="round">
                <animate attributeName="d" values="M 234 76 Q 267 90 300 76;M 234 72 Q 267 56 300 72;M 234 72 Q 267 56 300 72;M 234 76 Q 267 90 300 76" dur="5s" repeatCount="indefinite"/>
            </path>
            <line x1="252" y1="84" x2="252" y2="56" stroke="#10b981" stroke-width="2.5" marker-end="url(#arwG)"/>
            <line x1="282" y1="84" x2="282" y2="56" stroke="#10b981" stroke-width="2.5" marker-end="url(#arwG)"/>
            <text x="267" y="36" text-anchor="middle" fill="#fda4af" font-family="Cairo,sans-serif" font-size="10" font-weight="800">PELVIC FLOOR LIFT ↑</text>`,

        tilt: `
            ${mats}
            <circle cx="68" cy="156" r="13" fill="#e2e8f0"/>
            <path d="M 84 162 Q 140 147 196 164" fill="none" stroke="#e2e8f0" stroke-width="13" stroke-linecap="round">
                <animate attributeName="d" values="M 84 162 Q 140 147 196 164;M 84 164 Q 140 169 196 165;M 84 164 Q 140 169 196 165;M 84 162 Q 140 147 196 164" dur="4.5s" repeatCount="indefinite"/>
            </path>
            <ellipse cx="140" cy="168" rx="22" ry="6" fill="#10b981" fill-opacity="0.35">
                <animate attributeName="opacity" values="0.1;0.85;0.85;0.1" dur="4.5s" repeatCount="indefinite"/>
            </ellipse>
            <polyline points="196,165 244,108 290,171" fill="none" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="290" y1="171" x2="310" y2="171" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>
            <line x1="88" y1="169" x2="152" y2="169" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
            <path d="M 192 126 A 20 20 0 0 0 176 144" fill="none" stroke="#10b981" stroke-width="3" marker-end="url(#arwG)"/>
            <line x1="140" y1="116" x2="140" y2="146" stroke="#38bdf8" stroke-width="3" marker-end="url(#arwC)"/>
            <rect x="24" y="18" width="144" height="24" rx="12" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1"/>
            <text x="96" y="34" text-anchor="middle" fill="#6ee7b7" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800">TILT PELVIS FLAT ↓</text>`,

        heel_slide: `
            ${mats}
            <circle cx="66" cy="156" r="13" fill="#e2e8f0"/>
            <line x1="82" y1="165" x2="192" y2="166" stroke="#e2e8f0" stroke-width="13" stroke-linecap="round"/>
            <line x1="114" y1="171" x2="180" y2="171" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
            <polyline points="192,166 236,108 276,171" fill="none" stroke="#64748b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="192,166 242,108 282,171" fill="none" stroke="#10b981" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
                <animate attributeName="points" values="192,166 242,108 282,171;192,166 258,158 322,171;192,166 258,158 322,171;192,166 242,108 282,171" dur="4.5s" repeatCount="indefinite"/>
            </polyline>
            <line x1="86" y1="169" x2="148" y2="169" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
            <line x1="278" y1="154" x2="326" y2="154" stroke="#38bdf8" stroke-width="3" marker-end="url(#arwC)"/>
            <rect x="24" y="18" width="154" height="24" rx="12" fill="#0ea5e9" fill-opacity="0.16" stroke="#38bdf8" stroke-width="1"/>
            <text x="101" y="34" text-anchor="middle" fill="#7dd3fc" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800">SLIDE ONE HEEL →</text>`,

        bridge: `
            ${mats}
            <circle cx="68" cy="156" r="13" fill="#e2e8f0"/>
            <line x1="88" y1="169" x2="162" y2="169" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>
            <line x1="86" y1="163" x2="194" y2="165" stroke="#e2e8f0" stroke-width="13" stroke-linecap="round">
                <animate attributeName="y2" values="165;116;116;165" dur="4.5s" repeatCount="indefinite"/>
            </line>
            <polyline points="194,165 244,108 284,171" fill="none" stroke="#10b981" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">
                <animate attributeName="points" values="194,165 244,108 284,171;194,116 248,112 284,171;194,116 248,112 284,171;194,165 244,108 284,171" dur="4.5s" repeatCount="indefinite"/>
            </polyline>
            <line x1="284" y1="171" x2="306" y2="171" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>
            <line x1="194" y1="154" x2="194" y2="90" stroke="#10b981" stroke-width="3" marker-end="url(#arwG)"/>
            <rect x="24" y="18" width="142" height="24" rx="12" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1"/>
            <text x="95" y="34" text-anchor="middle" fill="#6ee7b7" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800">LIFT HIPS GENTLY ↑</text>`,

        cat_cow: `
            ${mats}
            <line x1="116" y1="106" x2="116" y2="171" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round"/>
            <line x1="116" y1="171" x2="88" y2="171" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
            <line x1="242" y1="106" x2="242" y2="171" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
            <circle cx="268" cy="96" r="13" fill="#e2e8f0">
                <animate attributeName="cy" values="92;108;108;92" dur="5s" repeatCount="indefinite"/>
            </circle>
            <path d="M 116 106 Q 179 112 242 106" fill="none" stroke="#10b981" stroke-width="13" stroke-linecap="round">
                <animate attributeName="d" values="M 116 106 Q 179 112 242 106;M 116 106 Q 179 64 242 106;M 116 106 Q 179 64 242 106;M 116 106 Q 179 112 242 106" dur="5s" repeatCount="indefinite"/>
            </path>
            <line x1="179" y1="92" x2="179" y2="50" stroke="#38bdf8" stroke-width="3" marker-end="url(#arwC)"/>
            <rect x="24" y="18" width="144" height="24" rx="12" fill="#0ea5e9" fill-opacity="0.16" stroke="#38bdf8" stroke-width="1"/>
            <text x="96" y="34" text-anchor="middle" fill="#7dd3fc" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800">ARCH UP / NEUTRAL ↕</text>`,

        bird_dog: `
            ${mats}
            <line x1="122" y1="106" x2="122" y2="171" stroke="#64748b" stroke-width="10" stroke-linecap="round"/>
            <line x1="122" y1="171" x2="96" y2="171" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
            <line x1="234" y1="106" x2="234" y2="171" stroke="#64748b" stroke-width="8" stroke-linecap="round"/>
            <line x1="122" y1="106" x2="234" y2="106" stroke="#e2e8f0" stroke-width="13" stroke-linecap="round"/>
            <circle cx="258" cy="96" r="12.5" fill="#e2e8f0"/>
            <line x1="234" y1="106" x2="238" y2="170" stroke="#10b981" stroke-width="9" stroke-linecap="round">
                <animate attributeName="x2" values="238;316;316;238" dur="4.5s" repeatCount="indefinite"/>
                <animate attributeName="y2" values="170;100;100;170" dur="4.5s" repeatCount="indefinite"/>
            </line>
            <line x1="122" y1="106" x2="120" y2="170" stroke="#10b981" stroke-width="10" stroke-linecap="round">
                <animate attributeName="x2" values="120;42;42;120" dur="4.5s" repeatCount="indefinite"/>
                <animate attributeName="y2" values="170;106;106;170" dur="4.5s" repeatCount="indefinite"/>
            </line>
            <line x1="274" y1="82" x2="322" y2="82" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arwC)"/>
            <line x1="88" y1="82" x2="40" y2="82" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arwC)"/>
            <rect x="24" y="18" width="154" height="24" rx="12" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1"/>
            <text x="101" y="34" text-anchor="middle" fill="#6ee7b7" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800">← OPPOSITE REACH →</text>`,

        wall_pushup: `
            ${mats}
            <line x1="286" y1="22" x2="286" y2="176" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
            <circle cx="222" cy="46" r="12.5" fill="#e2e8f0">
                <animate attributeName="cx" values="214;248;248;214" dur="4s" repeatCount="indefinite"/>
                <animate attributeName="cy" values="46;54;54;46" dur="4s" repeatCount="indefinite"/>
            </circle>
            <polyline points="170,171 196,114 216,66" fill="none" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
                <animate attributeName="points" values="170,171 196,114 216,66;170,171 212,118 244,72;170,171 212,118 244,72;170,171 196,114 216,66" dur="4s" repeatCount="indefinite"/>
            </polyline>
            <polyline points="216,68 248,74 282,78" fill="none" stroke="#10b981" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
                <animate attributeName="points" values="216,68 248,74 282,78;244,74 240,94 282,78;244,74 240,94 282,78;216,68 248,74 282,78" dur="4s" repeatCount="indefinite"/>
            </polyline>
            <line x1="202" y1="96" x2="236" y2="96" stroke="#38bdf8" stroke-width="3" marker-end="url(#arwC)"/>
            <rect x="24" y="18" width="144" height="24" rx="12" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1"/>
            <text x="96" y="34" text-anchor="middle" fill="#6ee7b7" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800">SAFE WALL PRESS →</text>`,

        band_row: `
            ${mats}
            <circle cx="114" cy="60" r="12.5" fill="#e2e8f0"/>
            <line x1="112" y1="78" x2="112" y2="162" stroke="#e2e8f0" stroke-width="13" stroke-linecap="round"/>
            <line x1="112" y1="164" x2="274" y2="166" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round"/>
            <line x1="274" y1="166" x2="278" y2="146" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/>
            <line x1="274" y1="158" x2="216" y2="112" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 3">
                <animate attributeName="x2" values="216;144;144;216" dur="4s" repeatCount="indefinite"/>
                <animate attributeName="y2" values="112;120;120;112" dur="4s" repeatCount="indefinite"/>
            </line>
            <polyline points="112,86 164,104 216,112" fill="none" stroke="#10b981" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
                <animate attributeName="points" values="112,86 164,104 216,112;112,86 80,118 144,120;112,86 80,118 144,120;112,86 164,104 216,112" dur="4s" repeatCount="indefinite"/>
            </polyline>
            <line x1="176" y1="76" x2="132" y2="76" stroke="#10b981" stroke-width="3" marker-end="url(#arwG)"/>
            <rect x="24" y="18" width="144" height="24" rx="12" fill="#0ea5e9" fill-opacity="0.16" stroke="#38bdf8" stroke-width="1"/>
            <text x="96" y="34" text-anchor="middle" fill="#7dd3fc" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800">← PULL &amp; OPEN CHEST</text>`,

        walking: `
            ${mats}
            <circle cx="176" cy="52" r="12.5" fill="#e2e8f0">
                <animate attributeName="cy" values="52;49;52;49;52" dur="1.6s" repeatCount="indefinite"/>
            </circle>
            <line x1="176" y1="68" x2="174" y2="116" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round"/>
            <line x1="174" y1="116" x2="152" y2="171" stroke="#64748b" stroke-width="10" stroke-linecap="round">
                <animate attributeName="x2" values="146;206;146" dur="1.6s" repeatCount="indefinite"/>
            </line>
            <line x1="174" y1="116" x2="206" y2="171" stroke="#10b981" stroke-width="10" stroke-linecap="round">
                <animate attributeName="x2" values="206;146;206" dur="1.6s" repeatCount="indefinite"/>
            </line>
            <line x1="176" y1="76" x2="148" y2="114" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round">
                <animate attributeName="x2" values="144;206;144" dur="1.6s" repeatCount="indefinite"/>
            </line>
            <line x1="176" y1="76" x2="204" y2="114" stroke="#38bdf8" stroke-width="8" stroke-linecap="round">
                <animate attributeName="x2" values="206;144;206" dur="1.6s" repeatCount="indefinite"/>
            </line>
            <line x1="224" y1="158" x2="274" y2="158" stroke="#10b981" stroke-width="3" marker-end="url(#arwG)"/>
            <rect x="24" y="18" width="154" height="24" rx="12" fill="#10b981" fill-opacity="0.16" stroke="#10b981" stroke-width="1"/>
            <text x="101" y="34" text-anchor="middle" fill="#6ee7b7" font-family="Cairo,sans-serif" font-size="10.5" font-weight="800">STEADY WALKING →</text>`
    };

    const inner = scenes[poseKey] || scenes.breathing;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220" width="360" height="220">${defs}<rect width="360" height="220" rx="16" fill="#0b1220"/>${inner}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const exercisesDatabase = [
    // ===================================================
    // عضلات الصدر (Chest)
    // ===================================================
    {
        id: "ex_ch_1",
        nameAr: "ضغط بنش مستوي بالبار",
        nameEn: "Barbell Bench Press",
        muscle: "صدر",
        secondary: ["ترايسبس", "كتف أمامي"],
        equipment: "باربل وبنش مستوي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif",
        setup: "استلقِ على البنش مع تثبيت القدمين بإحكام على الأرض، ضم لوحي الكتف للخلف ولأسفل (Retraction & Depression)، وامسك البار بقبضة أعرض قليلاً من عرض الكتفين.",
        execution: "أنزل البار بتحكم سلبي (Eccentric) نحو أسفل عظمة الصدر (Lower Sternum) مع إبقاء الكوعين بزاوية تقارب 45-75 درجة، ثم ادفع البار للأعلى بقوة وثبات دون فك لوحي الكتف.",
        mistakes: [
            "فتح الكوعين بزاوية 90 درجة مما يسبب ضغطاً حاداً على مفصل الكتف",
            "ارتطام البار بالصدر بقوة وارتداده (Bouncing)",
            "رفع المؤخرة عن البنش لتقليل المدى الحركي"
        ],
        breathing: "شهيق عميق وحبس الهواء في البطن أثناء النزول لتثبيت القفص الصدري، وزفير قوي بعد تجاوز نقطة الصعوبة أثناء الدفع.",
        alternatives: ["ex_ch_2", "ex_ch_5", "ex_ch_6"] // دمبل بنش، جهاز الصدر، المتوازي
    },
    {
        id: "ex_ch_2",
        nameAr: "ضغط بنش مستوي بالدمبل",
        nameEn: "Dumbbell Bench Press",
        muscle: "صدر",
        secondary: ["ترايسبس", "كتف أمامي"],
        equipment: "دمبلز وبنش مستوي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Press.gif",
        setup: "اجلس على طرف البنش مع وضع الدمبلز على الركبتين، استلقِ وادفع الدمبلز للأعلى بالركبتين، ثبت لوحي الكتف للخلف.",
        execution: "أنزل الدمبلز ببطء بمدى حركي كامل حتى مستوى الصدر للشعور بالإطالة الكاملة، ثم ادفعهما للأعلى بحركة مقوسة طفيفة دون تلامس الدمبلز بقوة في القمة.",
        mistakes: [
            "نزول غير متماثل بين الذراعين",
            "النزول السريع وفقدان التحكم العضلي",
            "تثبيت الكوعين على استقامة مقفولة (Lockout) في القمة"
        ],
        breathing: "شهيق أثناء نزول الدمبلز، وزفير عند الدفع للأعلى.",
        alternatives: ["ex_ch_1", "ex_ch_5"]
    },
    {
        id: "ex_ch_3",
        nameAr: "ضغط بنش مائل علوي بالدمبل",
        nameEn: "Incline Dumbbell Press",
        muscle: "صدر",
        secondary: ["صدر علوي", "كتف أمامي", "ترايسبس"],
        equipment: "دمبلز وبنش مائل (30-45 درجة)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Dumbbell-Press.gif",
        setup: "اضبط البنش بزاوية 30 إلى 45 درجة (أكثر من ذلك يركز على الكتف)، استقر مع تثبيت القدمين والظهر مشدود.",
        execution: "أنزل الدمبلز بمدى حركي عميق نحو أعلى الصدر، ثم ادفع للأعلى باتجاه منتصف الصدر العلوي مع عصر الألياف العلوية.",
        mistakes: [
            "رفع زاوية البنش لـ 60 درجة مما يقلب التمرين لتمرين أكتاف",
            "انفلات المعصم للخلف تحت ثقل الدمبل"
        ],
        breathing: "شهيق أثناء نزول الوزن بتحكم، وزفير عند الدفع لأعلى.",
        alternatives: ["ex_ch_4", "ex_ch_1"]
    },
    {
        id: "ex_ch_4",
        nameAr: "تفتيح كيبل للصدر (كروس أوفر)",
        nameEn: "Cable Chest Fly / Crossover",
        muscle: "صدر",
        secondary: ["صدر أوسط وسفلي"],
        equipment: "جهاز الكيبل (Cable Crossover)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Cable-Crossover.gif",
        setup: "اضبط بكرات الكيبل على مستوى الصدر أو أعلى قليلاً، تقدم خطوة للأمام لتحقيق ثبات الجذع، مع ثني خفيف وثابت في الكوعين.",
        execution: "افتح الذراعين للخلف للشعور بإطالة عضلات الصدر، ثم ضم الذراعين للأمام في حركة عناق نصف دائرية مع عصر عضلات الصدر بقوة في نقطة الذروة.",
        mistakes: [
            "ثني وفرد الكوعين وتحويل التمرين لضغط بدلاً من تفتيح (Fly)",
            "استخدام تأرجح الجذع لدفع الأوزان"
        ],
        breathing: "شهيق أثناء فتح الذراعين للخلف، وزفير أثناء ضم الكيبل للأمام.",
        alternatives: ["ex_ch_2", "ex_ch_6"]
    },
    {
        id: "ex_ch_5",
        nameAr: "ضغط الصدر بالجهاز (تشيست برس)",
        nameEn: "Machine Chest Press",
        muscle: "صدر",
        secondary: ["ترايسبس", "كتف أمامي"],
        equipment: "جهاز ضغط الصدر (Machine)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Chest-Press-Machine.gif",
        setup: "اضبط ارتفاع المقعد بحيث تكون المقابض في مستوى منتصف الصدر تماماً، الصق الظهر والمقعدة بالمسند.",
        execution: "ادفع المقابض للأمام بتحكم حتى فرد الذراعين تقريباً دون قفل المفاصل، ثم عد ببطء في 3 ثوانٍ للاستفادة من المقاومة المستمرة للجهاز.",
        mistakes: [
            "ضبط المقعد منخفضاً أو مرتفعاً جداً مما يؤذي أوتار الكتف",
            "ترك الوزن يصطدم ببعضه في نهاية التكرار"
        ],
        breathing: "شهيق أثناء رجوع المقابض للخلف، وزفير أثناء الدفع للأمام.",
        alternatives: ["ex_ch_1", "ex_ch_2"]
    },
    {
        id: "ex_ch_6",
        nameAr: "تمرين المتوازي لأسفل الصدر",
        nameEn: "Chest Dips",
        muscle: "صدر",
        secondary: ["صدر سفلي", "ترايسبس"],
        equipment: "جهاز المتوازي (Dip Station)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Chest-Dips.gif",
        setup: "امسك بقبضات المتوازي، ارفع جسمك ومل بجذعك للأمام بزاوية 30 درجة مع ثني الركبتين لتركيز الجهد على الصدر السفلي وليس الترايسبس فقط.",
        execution: "انزل ببطء حتى تصبح زاوية الكوع 90 درجة وتستشعر الإطالة في الصدر، ثم ادفع للأعلى للعودة لوضع البداية.",
        mistakes: [
            "النزول المفرط للأسفل مما يضع ضغطاً تمزقياً على مفصل الكتف",
            "إبقاء الجسم مستقيماً بالكامل (يحول التركيز للترايسبس)"
        ],
        breathing: "شهيق أثناء النزول، وزفير قوي أثناء الصعود.",
        alternatives: ["ex_ch_4", "ex_ch_1"]
    },

    // ===================================================
    // عضلات الظهر (Back)
    // ===================================================
    {
        id: "ex_bk_1",
        nameAr: "سحب ظهر عالي بالكيبل (لات بول داون)",
        nameEn: "Lat Pulldown",
        muscle: "ظهر",
        secondary: ["بايسبس", "عضلة المجنص Lats"],
        equipment: "جهاز سحب الظهر العالي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lat-Pulldown.gif",
        setup: "اضبط وسادة الفخذين لتثبيت رجليك بإحكام، امسك البار بقبضة أعرض من الكتفين بقليل، الصدر للأعلى وقوس خفيف جداً في أسفل الظهر.",
        execution: "اسحب البار باتجاه أعلى الصدر مع سحب الكوعين للأسفل وللداخل، اعصر عضلات المجنص لثانية، ثم اصعد ببطء مع فرد الذراعين بالكامل لتحقيق أقصى استطالة.",
        mistakes: [
            "الميلان المبالغ فيه للخلف واستخدام عزم الجسم لتحريك البار",
            "سحب البار خلف الرقبة (يسبب ضغطاً ضاراً على الفقرات العنقية)"
        ],
        breathing: "زفير أثناء سحب البار نحو الصدر، وشهيق أثناء الصعود للأعلى.",
        alternatives: ["ex_bk_2", "ex_bk_4"] // عقلة، سحب أرضي
    },
    {
        id: "ex_bk_2",
        nameAr: "تمرين العقلة بوزن الجسم",
        nameEn: "Pull-ups",
        muscle: "ظهر",
        secondary: ["عضلة المجنص", "بايسبس", "قبضة اليد"],
        equipment: "بار العقلة (Pull-up Bar)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pull-up.gif",
        setup: "تعلق ببار العقلة بقبضة واسعة للأمام، ضم لوحي الكتف للخلف ولأسفل قبل بدء السحب.",
        execution: "اسحب نفسك للأعلى حتى تتجاوز ذقنك مستوى البار، مع التركيز على قيادة الحركة بالكوعين وليس بالبايسبس فقط، ثم انزل بتحكم لأسفل.",
        mistakes: [
            "أرجحة الساقين والجسم (Kipping) بدلاً من الرفع بالقوة العضلية النقية",
            "عدم النزول لمدى حركي كامل"
        ],
        breathing: "زفير قوي أثناء الصعود، وشهيق هادئ أثناء النزول.",
        alternatives: ["ex_bk_1", "ex_bk_4"]
    },
    {
        id: "ex_bk_3",
        nameAr: "سحب بار منحني (بنت أوفر رو)",
        nameEn: "Barbell Bent-Over Row",
        muscle: "ظهر",
        secondary: ["عضلات وسط الظهر", "ترابيس", "قطنية"],
        equipment: "باربل وأوزان",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bent-Over-Row.gif",
        setup: "قف مع مباعدة القدمين بعرض الكتفين، اثنِ ركبتيك قليلاً وادفع مؤخرتك للخلف حتى يصبح جذعك مائلاً بزاوية 45 درجة مع الحفاظ على استقامة العمود الفقري التامة.",
        execution: "اسحب البار باتجاه أسفل البطن / السرة مع سحب الكوعين للأعلى وضغط لوحي الكتف معاً في القمة، ثم أنزل البار بتحكم.",
        mistakes: [
            "تقوس الظهر السفلي مما يعرض الغضاريف للإصابة المباشرة",
            "رفع الجذع لأعلى مع كل تكرار لتقليل الحمل"
        ],
        breathing: "شهيق قبل السحب، وزفير أثناء سحب البار للأعلى.",
        alternatives: ["ex_bk_4", "ex_bk_5"]
    },
    {
        id: "ex_bk_4",
        nameAr: "سحب أرضي بالكيبل (سيتد كيبل رو)",
        nameEn: "Seated Cable Row",
        muscle: "ظهر",
        secondary: ["عضلات الظهر الوسطى", "مجانس", "بايسبس"],
        equipment: "جهاز السحب الأرضي (Seated Row Machine)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Cable-Row.gif",
        setup: "اجلس مع وضع القدمين على المنصات وثني خفيف في الركبتين، امسك المقبض وظل ظهرك مستقيماً والكتفان مسترخيان للأسفل.",
        execution: "اسحب المقبض باتجاه أسفل البطن مع دفع الصدر للأمام وعصر لوحي الكتف معاً، ثم مد الذراعين للأمام ببطء للشعور بالتمدد دون تقويس الظهر.",
        mistakes: [
            "التأرجح بالظهر للأمام والخلف كالمجداف",
            "سحب المقبض نحو الصدر العلوي بدلاً من البطن"
        ],
        breathing: "زفير عند سحب الكيبل للجسم، وشهيق عند مد الذراعين للأمام.",
        alternatives: ["ex_bk_3", "ex_bk_5"]
    },
    {
        id: "ex_bk_5",
        nameAr: "سحب دمبل فردي على البنش (دمبل رو)",
        nameEn: "Single-Arm Dumbbell Row",
        muscle: "ظهر",
        secondary: ["مجانس", "وسط الظهر", "كتف خلفي"],
        equipment: "دمبل وبنش مستوي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Row.gif",
        setup: "ضع ركبة ويداً واحدة على البنش لدعم الظهر، القدم الأخرى على الأرض، أمسك الدمبل باليد الحرة مع إبقاء الظهر موازياً للأرض.",
        execution: "اسحب الدمبل باتجاه مفصل الفخذ (حركة مقوسة نحو الورك) وليس نحو الإبط، مع عصر عضلة الظهر في القمة، ثم انزل ببطء لتحقيق استطالة كاملة.",
        mistakes: [
            "لف الجذع بشكل مفرط لرفع وزن ثقيل جداً",
            "سحب الدمبل للأمام نحو الكتف بدلاً من اتجاه الورك"
        ],
        breathing: "زفير أثناء السحب للأعلى، وشهيق أثناء النزول.",
        alternatives: ["ex_bk_4", "ex_bk_3"]
    },
    {
        id: "ex_bk_6",
        nameAr: "تمرين الرفعة الميتة التقليدية (ديدليفت)",
        nameEn: "Barbell Deadlift",
        muscle: "ظهر",
        secondary: ["سلسلة خلفية كاملة", "أرجل خلفية", "مؤخرة", "قطنية", "ترابيس"],
        equipment: "باربل أولمبي وأوزان",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Deadlift.gif",
        setup: "قف مع جعل البار فوق منتصف مشط القدم تماماً، انزل بمفصل الورك وامسك البار بقبضة خارج ركبتيك، ارفع الصدر واسحب لوحي الكتف للخلف وشغل عضلات الكور.",
        execution: "ادفع الأرض بقدميك كما لو كنت تدفع الأرض لأسفل، ارفع البار بمحاذاة قصبة الساق حتى الوقوف المستقيم بالكامل مع قفل الورك، ثم انزل بنفس المسار المحكوم.",
        mistakes: [
            "انحناء وتقوس الظهر السفلي (خطر إصابة جسيم)",
            "ابتعاد البار عن الساقين أثناء الرفع",
            "الميلان المفرط للخلف في قمة الوقوف (Hyper-extension)"
        ],
        breathing: "شهيق عميق وحبس الهواء في البطن (Valsalva Maneuver) قبل الرفع، والزفير بعد تجاوز مرحلة الصعود.",
        alternatives: ["ex_lg_2", "ex_bk_3"]
    },

    // ===================================================
    // عضلات الأكتاف (Shoulders)
    // ===================================================
    {
        id: "ex_sh_1",
        nameAr: "ضغط كتف بالدمبل أثناء الجلوس",
        nameEn: "Seated Dumbbell Shoulder Press",
        muscle: "أكتاف",
        secondary: ["كتف أمامي", "كتف جانبي", "ترايسبس"],
        equipment: "دمبلز وبنش بزاوية 75-80 درجة",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Shoulder-Press.gif",
        setup: "اجلس على بنش شبه قائم مع تثبيت الظهر، ارفع الدمبلز إلى مستوى الأذنين مع توجيه الكوعين قليلاً للأمام (Plane of Scapula).",
        execution: "ادفع الدمبلز للأعلى فوق الرأس بمسار مقوس خفيف حتى التقارب، ثم انزل ببطء حتى يصل الدمبل لمستوى شحمة الأذن.",
        mistakes: [
            "فرد الكوعين للخارج بزاوية 180 درجة مما يضغط أوتار الكتف الحساسة",
            "تقويس أسفل الظهر بشكل مفرط عن المسند"
        ],
        breathing: "شهيق أثناء النزول، وزفير عند الدفع للأعلى.",
        alternatives: ["ex_sh_2", "ex_sh_5"]
    },
    {
        id: "ex_sh_2",
        nameAr: "ضغط عسكري بالبار واقفاً (أوفرهيد برس)",
        nameEn: "Overhead Military Barbell Press",
        muscle: "أكتاف",
        secondary: ["كتف أمامي", "عضلات الكور", "ترايسبس"],
        equipment: "باربل أولمبي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/04/Barbell-Military-Press.gif",
        setup: "قف بثبات مع قبض عضلات البطن والمؤخرة، امسك البار بقبضة أوسع قليلاً من الكتفين مع ارتكازه على أعلى الصدر.",
        execution: "ادفع البار عمودياً للأعلى مع إرجاع الرأس قليلاً للخلف لإفساح مسار البار، ثم ادخل رأسك للأمام بمجرد تجاوز البار لمستوى الجبهة.",
        mistakes: [
            "انحناء الظهر للخلف للتحايل على الوزن",
            "ثني الركبتين واستخدام دفع الساقين (يحوله لـ Push Press)"
        ],
        breathing: "شهيق وحبس الهواء في البطن، زفير عند فرد الذراعين في القمة.",
        alternatives: ["ex_sh_1", "ex_sh_5"]
    },
    {
        id: "ex_sh_3",
        nameAr: "رفرفة جانبية بالدمبل (لاترال ريز)",
        nameEn: "Dumbbell Lateral Raise",
        muscle: "أكتاف",
        secondary: ["كتف جانبي - يعطي العرض والشكل V"],
        equipment: "دمبلز خفيفة إلى متوسطة",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif",
        setup: "قف مع ميلان طفيف جداً للجذع للأمام، امسك الدمبلز بجانب فخذيك مع ثني بسيط وثابت في الكوعين.",
        execution: "ارفع الذراعين للجانبين بقيادة الكوعين حتى مستوى الكتف فقط (كأنك تصب الماء من إبريق)، توقف لجزء من الثانية ثم انزل ببطء في ثانيتين.",
        mistakes: [
            "استخدام وزن ثقيل جداً والتأرجح بالجسم والظهر",
            "رفع اليدين أعلى من الكوعين (يركز على مفصل الكوع بدلاً من الكتف)",
            "رفع الوزن أعلى من مستوى الكتف (يشغل الترابيس العلوية)"
        ],
        breathing: "زفير أثناء رفع الدمبل للأعلى، وشهيق أثناء النزول المحكوم.",
        alternatives: ["ex_sh_4", "ex_sh_6"]
    },
    {
        id: "ex_sh_4",
        nameAr: "رفرفة جانبية بالكيبل مفرد",
        nameEn: "Single-Arm Cable Lateral Raise",
        muscle: "أكتاف",
        secondary: ["كتف جانبي"],
        equipment: "جهاز الكيبل بمقبض مفرد",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Cable-Lateral-Raise.gif",
        setup: "اضبط بكرة الكيبل على أدنى نقطة، قف بجانب الجهاز وامسك المقبض باليد البعيدة من خلف ظهرك أو أمامك.",
        execution: "ارفع الكيبل للجانب للأعلى حتى مستوى الكتف مع ثبات الجذع، مع الاستفادة من المقاومة المستمرة للكيبل في قاع الحركة وأعلاها.",
        mistakes: [
            "رفع الكتف نفسه (Shrug) أثناء الحركة بدلاً من رفع الذراع"
        ],
        breathing: "زفير عند الرفع، وشهيق عند النزول.",
        alternatives: ["ex_sh_3", "ex_sh_6"]
    },
    {
        id: "ex_sh_5",
        nameAr: "سحب للوجه بالكيبل (فيس بول)",
        nameEn: "Face Pulls with Rope",
        muscle: "أكتاف",
        secondary: ["كتف خلفي", "عضلات الروتونات كف الكف", "أعلى الظهر"],
        equipment: "جهاز الكيبل بحبل مزدوج (Rope)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Face-Pull.gif",
        setup: "اضبط بكرة الكيبل عند مستوى العين أو أعلى قليلاً، امسك الحبل بقبضة إبهام للأعلى، وارجع خطوتين للخلف.",
        execution: "اسحب الحبل باتجاه جانبي الوجه / الأذنين مع تدوير الكتفين للخارج وفصل طرفي الحبل للخارج، اعصر عضلات الكتف الخلفي لثانية ثم عد ببطء.",
        mistakes: [
            "سحب الحبل للأسفل نحو الصدر بدلاً من الوجه",
            "استخدام أوزان ثقيلة تمنع الدوران الخارجي السليم للكتف"
        ],
        breathing: "زفير عند سحب الحبل للوجه، وشهيق عند العودة للأمام.",
        alternatives: ["ex_sh_6", "ex_bk_4"]
    },
    {
        id: "ex_sh_6",
        nameAr: "رفرفة كتف خلفي بالجهاز (ريفيرس بك دك)",
        nameEn: "Reverse Pec Deck Fly",
        muscle: "أكتاف",
        secondary: ["كتف خلفي", "ترابيس وسطى"],
        equipment: "جهاز الفراشة العكسي (Reverse Fly Machine)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Rear-Delt-Machine-Flys.gif",
        setup: "اجلس مواجهاً للجهاز مع الصاق الصدر بالمسند، اضبط المقابض على مستوى الكتف تماماً، مع انحناء خفيف في الكوعين.",
        execution: "افتح الذراعين للخلف باستخدام عضلات الكتف الخلفي حتى يصبح الذراعان موازيين للجسم، ثم عد ببطء دون أن تتلامس الأوزان.",
        mistakes: [
            "ثني الكوعين ومحاولة سحب الوزن بالجسم",
            "انفصال الصدر عن وسادة الجهاز"
        ],
        breathing: "زفير أثناء فتح الذراعين للخلف، وشهيق أثناء العودة للأمام.",
        alternatives: ["ex_sh_5", "ex_sh_3"]
    },

    // ===================================================
    // عضلات الأرجل والأفخاذ (Legs)
    // ===================================================
    {
        id: "ex_lg_1",
        nameAr: "سكوات خلفي بالبار (القرفصاء)",
        nameEn: "Barbell Back Squat",
        muscle: "أرجل",
        secondary: ["عضلات الفخذ الأمامية Quads", "مؤخرة Glutes", "أرجل خلفية", "كور"],
        equipment: "باور راك وباربل أولمبي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/BARBELL-SQUAT.gif",
        setup: "ضع البار على عضلات الترابيس (High Bar) أو الكتف الخلفي (Low Bar)، قف مع مباعدة القدمين بعرض الكتفين مع توجيه أصابع القدمين للخارج قليلاً (15-30 درجة).",
        execution: "خذ نفساً عميقاً واحبسه في بطنك، انزل بدفع الورك للخلف وثني الركبتين مع توجيه الركبتين باتجاه أصابع القدمين حتى موازاة الفخذين للأرض (Parallel)، ثم ادفع الأرض بقوة للصعود.",
        mistakes: [
            "انهيار الركبتين للداخل أثناء الصعود (Knee Valgus)",
            "رفع الكعبين عن الأرض وانتقال الحمل بالكامل على الركبة",
            "انحناء الظهر للأمام بشكل مفرط"
        ],
        breathing: "شهيق عميق وحبس الهواء في البطن قبل النزول لتأمين العمود الفقري، والزفير عند تجاوز منتصف الصعود.",
        alternatives: ["ex_lg_3", "ex_lg_6"] // لج برس، هاك سكوات / سبليت سكوات
    },
    {
        id: "ex_lg_2",
        nameAr: "ديدليفت روماني بالدمبل أو البار (RDL)",
        nameEn: "Romanian Deadlift (RDL)",
        muscle: "أرجل",
        secondary: ["أفخاذ خلفية Hamstrings", "مؤخرة Glutes", "أسفل الظهر"],
        equipment: "دمبلز أو باربل",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Romanian-Deadlift.gif",
        setup: "قف باستقامة مع مسك الدمبلز أمام فخذيك، اثنِ ركبتيك ثنية طفيفة وثابتة طوال الحركة (Soft Knees).",
        execution: "ادفع حوضك ومؤخرتك للخلف كأنك تغلق باباً بمؤخرتك، مع جعل الدمبلز تنزلق بمحاذاة ساقيك حتى تشعر بإطالة قوية في أوتار الركبة الخلفية، ثم ادفع حوضك للأمام للصعود وعصر المؤخرة.",
        mistakes: [
            "ثني الركبتين الزائد وتحويل التمرين لسكوات",
            "تقوس الظهر السفلي لمحاولة إنزال الدمبلز لملامسة الأرض"
        ],
        breathing: "شهيق أثناء دفع الورك للخلف، وزفير عند العودة للأمام.",
        alternatives: ["ex_lg_5", "ex_bk_6"]
    },
    {
        id: "ex_lg_3",
        nameAr: "دفع الأرجل بالجهاز (لج برس)",
        nameEn: "Leg Press Machine",
        muscle: "أرجل",
        secondary: ["أفخاذ أمامية", "مؤخرة", "أفخاذ خلفية"],
        equipment: "جهاز دفع الأرجل زاوية 45 درجة",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif",
        setup: "اجلس مع الصاق الظهر والمؤخرة بالمسند بإحكام، ضع القدمين بمنتصف اللوحة بعرض الكتفين، فك قفل الأمان.",
        execution: "انزل بالمنصة ببطء حتى تصبح زاوية الركبتين 90 درجة دون أن تنفصل مؤخرتك عن المقعد، ثم ادفع بكعبيك للأعلى دون قفل الركبة بالكامل في النهاية.",
        mistakes: [
            "قفل مفصل الركبة بالكامل بقوة (Lockout) مما يسبب خطورة بالغة على المفصل",
            "ارتفاع المؤخرة عن المقعد مما يضغط الفقرات القطنية"
        ],
        breathing: "شهيق أثناء نزول المنصة، وزفير أثناء دفعها للأعلى.",
        alternatives: ["ex_lg_1", "ex_lg_6"]
    },
    {
        id: "ex_lg_4",
        nameAr: "فرد أرجل أمامي بالجهاز (لج إكستنشن)",
        nameEn: "Leg Extension Machine",
        muscle: "أرجل",
        secondary: ["عزل عضلات الفخذ الأمامية Quads"],
        equipment: "جهاز فرد الأرجل",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/LEG-EXTENSION.gif",
        setup: "اضبط مسند الظهر بحيث تكون ركبتاك متماشيتين تماماً مع محور دوران الجهاز، والوسادة فوق مفصل الكاحل مباشرة.",
        execution: "ارفع الساقين للأعلى حتى استقامة الفخذين مع عصر عضلات الفخذ الأمامية لثانية في القمة، ثم انزل ببطء في 3 ثوانٍ.",
        mistakes: [
            "ركل الوزن للأعلى بسرعة دون تحكم عضلي",
            "ضبط الوسادة على قصبة الساق بدلاً من الكاحل"
        ],
        breathing: "زفير عند رفع الساقين، وشهيق عند النزول البطيء.",
        alternatives: ["ex_lg_1", "ex_lg_3"]
    },
    {
        id: "ex_lg_5",
        nameAr: "ثني أرجل خلفي بالجهاز مستلقياً (لاينج ليج كيرل)",
        nameEn: "Lying Leg Curl",
        muscle: "أرجل",
        secondary: ["أفخاذ خلفية Hamstrings"],
        equipment: "جهاز ثني الأرجل مستلقياً",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2022/05/Lying-leg-curl.gif",
        setup: "استلقِ على البطن وضع وسادة الجهاز خلف أوتار الكاحل مباشرة، امسك بالمقابض وثبت حوضك ملاصقاً للوسادة.",
        execution: "اثنِ ساقيك للأعلى بقوة باتجاه المؤخرة، اعصر عضلات الفخذ الخلفية لثانية، ثم انزل بتحكم كامل.",
        mistakes: [
            "رفع الحوض عن البنش أثناء رفع الوزن للتخفيف من الحمل",
            "النزول السريع وإفلات المقاومة"
        ],
        breathing: "زفير عند ثني الساقين للأعلى، وشهيق عند إنزال الساقين.",
        alternatives: ["ex_lg_2", "ex_bk_6"]
    },
    {
        id: "ex_lg_6",
        nameAr: "سكوات بلغاري منفصل بالدمبل (بلغاريان سبليت سكوات)",
        nameEn: "Bulgarian Split Squat",
        muscle: "أرجل",
        secondary: ["مؤخرة Glutes", "فخذ أمامي", "توازن"],
        equipment: "دمبلز وبنش مستوي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/05/Dumbbell-Bulgarian-Split-Squat.gif",
        setup: "قف على بعد خطوتين أمام البنش، ضع مشط قدمك الخلفية على البنش، وامسك دمبلين بكلتا يديك.",
        execution: "انزل بجسمك عمودياً حتى تقترب ركبتك الخلفية من الأرض مع الحفاظ على الركبة الأمامية فوق مشط القدم، ثم ادفع بكعب القدم الأمامية للوقوف.",
        mistakes: [
            "الوقوف قريباً جداً من البنش مما يضغط ركبة القدم الأمامية",
            "انحناء الجذع وفقدان التوازن"
        ],
        breathing: "شهيق أثناء النزول، وزفير عند الدفع للأعلى.",
        alternatives: ["ex_lg_1", "ex_lg_3"]
    },

    // ===================================================
    // عضلات الذراعين (Arms - Biceps & Triceps)
    // ===================================================
    {
        id: "ex_arm_1",
        nameAr: "تبادل بايسبس بالدمبل مائلاً (إنكلاين كيرل)",
        nameEn: "Incline Dumbbell Bicep Curl",
        muscle: "ذراعين",
        secondary: ["الرأس الطويل للبايسبس"],
        equipment: "دمبلز وبنش مائل بزاوية 60 درجة",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Seated-Incline-Dumbbell-Curl.gif",
        setup: "اجلس على بنش مائل بزاوية 60 درجة، دع ذراعيك تتدليان عمودياً للأسفل للشعور بأقصى إطالة ممكنة للرأس الطويل للبايسبس.",
        execution: "اثنِ الكوعين وارفع الدمبلز للأعلى مع تدوير المعصم للخارج (Supination) في منتصف الحركة، اعصر البايسبس في القمة ثم انزل ببطء شديد.",
        mistakes: [
            "تحريك الكوعين للأمام للمساعدة في رفع الوزن بدلاً من عزلهما",
            "رفع الرأس والكتفين عن البنش"
        ],
        breathing: "زفير أثناء ثني الذراعين للأعلى، وشهيق أثناء النزول.",
        alternatives: ["ex_arm_2", "ex_arm_3"]
    },
    {
        id: "ex_arm_2",
        nameAr: "مرجحة بايسبس بالبار الزجزاج (EZ Bar Curl)",
        nameEn: "EZ-Bar Bicep Curl",
        muscle: "ذراعين",
        secondary: ["عضلة البايسبس كاملة", "الساعدين"],
        equipment: "بار زجزاج (EZ Bar) وأوزان",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Z-Bar-Curl.gif",
        setup: "قف باستقامة مع مسك البار من المنحنيات المريحة للمعصم بقبضة بعرض الكتفين، ثبت الكوعين بجانب الجذع.",
        execution: "ارفع البار للأعلى في مسار دائري حتى يلامس أعلى الصدر تقريباً دون تحريك الكوعين للأمام، اعصر البايسبس ثم انزل بتحكم في 3 ثوانٍ.",
        mistakes: [
            "أرجحة الظهر واستخدام عزم الجسم لتحريك البار",
            "عدم فرد الذراع لمدى حركي كامل في الأسفل"
        ],
        breathing: "زفير أثناء رفع البار، وشهيق أثناء النزول.",
        alternatives: ["ex_arm_1", "ex_arm_3"]
    },
    {
        id: "ex_arm_3",
        nameAr: "تبادل شاكوش بالدمبل (هامر كيرل)",
        nameEn: "Dumbbell Hammer Curl",
        muscle: "ذراعين",
        secondary: ["عضلة البراكياليس Brachialis (عرض الذراع)", "عضلات الساعد"],
        equipment: "دمبلز",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Hammer-Curl.gif",
        setup: "قف بثبات وامسك الدمبلز مع توجيه راحتي اليدين للداخل في مواجهة بعضهما (Neutral Grip).",
        execution: "ارفع الدمبلز للأعلى مع الحفاظ على وضعية الشاكوش دون تدوير المعصم، اعصر العضلة في القمة، ثم انزل ببطء لتحقيق أكبر ضخامة لعضلة الساعد والبراكياليس.",
        mistakes: [
            "تأرجح الكوعين للأمام والخلف",
            "الاستعجال في النزول وفقدان المقاومة السلبية"
        ],
        breathing: "زفير عند الرفع، وشهيق عند النزول.",
        alternatives: ["ex_arm_1", "ex_arm_2"]
    },
    {
        id: "ex_arm_4",
        nameAr: "سحب ترايسبس بالكيبل بالحبل (تراي روپ)",
        nameEn: "Triceps Rope Pushdown",
        muscle: "ذراعين",
        secondary: ["الرأس الجانبي والخارجي للترايسبس"],
        equipment: "جهاز الكيبل بحبل مزدوج",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Rope-Pushdown.gif",
        setup: "اضبط البكرة في الأعلى، اثنِ الجذع للأمام قليلاً، الصق الكوعين بجانبي القفص الصدري وثبتهما كالمفصلة.",
        execution: "ادفع الحبل للأسفل حتى فرد الذراعين بالكامل وافصل طرفي الحبل للخارج لزيادة عصر الرأس الخارجي للترايسبس، ثم اصعد ببطء حتى زاوية 90 درجة فقط.",
        mistakes: [
            "تحريك الكوعين للأمام وللخلف مما يدخل عضلات الظهر والصدر في الحركة",
            "الصعود المفرط بالحبل للأعلى مما يفقد الترايسبس الشد العضلي"
        ],
        breathing: "زفير عند فرد الذراعين للأسفل، وشهيق عند الصعود للأعلى.",
        alternatives: ["ex_arm_5", "ex_arm_6"]
    },
    {
        id: "ex_arm_5",
        nameAr: "كسارة الجمجمة بالبار على البنش (سكال كراشر)",
        nameEn: "Lying Triceps Extension (Skull Crusher)",
        muscle: "ذراعين",
        secondary: ["الرأس الطويل للترايسبس"],
        equipment: "بار زجزاج وبنش مستوي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Dumbbell-Skull-Crusher.gif",
        setup: "استلقِ على البنش مع مسك البار بقبضة ضيقة، افرد ذراعيك للأعلى ثم ملهما قليلاً للخلف بزاوية 75 درجة للحفاظ على الشد الدائم.",
        execution: "اثنِ الكوعين فقط وأنزل البار بتحكم شديد نحو قمة رأسك / الجبهة، ثم افرد الكوعين للعودة لنقطة البداية مع عصر الترايسبس.",
        mistakes: [
            "فتح الكوعين للخارج بشكل مفرط (يجب الحفاظ عليهما متجهين للأمام)",
            "تحريك الكتفين بدلاً من عزل الكوعين فقط"
        ],
        breathing: "شهيق أثناء نزول البار نحو الرأس، وزفير عند فرد الذراعين.",
        alternatives: ["ex_arm_4", "ex_arm_6"]
    },
    {
        id: "ex_arm_6",
        nameAr: "مد ترايسبس بالدمبل خلف الرأس بكلتا اليدين",
        nameEn: "Overhead Dumbbell Triceps Extension",
        muscle: "ذراعين",
        secondary: ["الرأس الطويل للترايسبس"],
        equipment: "دمبل ثقيل وبنش مع مسند",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Seated-Dumbbell-Triceps-Extension.gif",
        setup: "اجلس على بنش، ارفع الدمبل بكلتا اليدين خلف رأسك مع إحاطة القرص العلوي بكفتي يديك، ثبت الكوعين بجانب الرأس.",
        execution: "انزل بالدمبل خلف الرقبة بمدى حركي كامل لإطالة الرأس الطويل للترايسبس، ثم ادفع الدمبل للأعلى حتى استقامة الذراعين.",
        mistakes: [
            "تباعد الكوعين للخارج بشكل مبالغ فيه",
            "تقوس أسفل الظهر المفرط"
        ],
        breathing: "شهيق أثناء نزول الدمبل خلف الرأس، وزفير عند الدفع للأعلى.",
        alternatives: ["ex_arm_4", "ex_arm_5"]
    },

    // ===================================================
    // عضلات البطن والكور (Abs & Core)
    // ===================================================
    {
        id: "ex_ab_1",
        nameAr: "رفع الأرجل معلقاً على العقلة (هانغينغ ليج ريز)",
        nameEn: "Hanging Leg Raise",
        muscle: "بطن وكور",
        secondary: ["عضلات أسفل البطن", "عضلات الحوض المثنية"],
        equipment: "بار عقلة",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/08/Hanging-Leg-Raises.gif",
        setup: "تعلق ببار العقلة مع تثبيت الكتفين والجذع لمنع التأرجح.",
        execution: "ارفع رجليك للأعلى (أو اثنِ ركبتيك للمبتدئين) حتى تتجاوز مستوى الحوض مع تدوير الحوض للأعلى لعصر عضلات البطن السفلية، ثم انزل ببطء شديد.",
        mistakes: [
            "أرجحة الجسم واستخدام قوة الاندفاع بدلاً من عضلات البطن",
            "رفع الساقين دون تدوير الحوض (يشغل عضلة الفخذ فقط)"
        ],
        breathing: "زفير قوي عند رفع الساقين للأعلى، وشهيق أثناء النزول.",
        alternatives: ["ex_ab_2", "ex_ab_3"]
    },
    {
        id: "ex_ab_2",
        nameAr: "طحن بطن بالكيبل (كيبل كرانش)",
        nameEn: "Kneeling Cable Crunch",
        muscle: "بطن وكور",
        secondary: ["عضلة البطن المستقيمة كاملة"],
        equipment: "جهاز الكيبل بالحبل",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Kneeling-Cable-Crunch.gif",
        setup: "اركع على ركبتيك أمام جهاز الكيبل، امسك الحبل وضعه بجانبي رأسك عند الجبهة، ثبت حوضك بحيث لا يتحرك للأمام أو الخلف.",
        execution: "اثنِ جذعك واقترب برأسك نحو ركبتيك من خلال عصر عضلات البطن للداخل كأنك تلف العمود الفقري، اعصر لثانية ثم اصعد ببطء.",
        mistakes: [
            "الجلوس على الكعبين وتحريك الفخذين بدلاً من ثني البطن",
            "سحب الحبل بالذراعين بدلاً من عضلات البطن"
        ],
        breathing: "زفير قوي أثناء طحن البطن لأسفل، وشهيق أثناء العودة للأعلى.",
        alternatives: ["ex_ab_1", "ex_ab_3"]
    },
    {
        id: "ex_ab_3",
        nameAr: "تمرين البلانك الثابت (Plank)",
        nameEn: "Core Stability Plank",
        muscle: "بطن وكور",
        secondary: ["عضلات البطن العميقة", "أسفل الظهر", "استقرار الحوض"],
        equipment: "سجادة أرضية",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/plank.gif",
        setup: "استند على الساعدين وأطراف أصابع القدمين، مع جعل الجسم خطاً مستقيماً واحداً من الرأس حتى الكعبين.",
        execution: "اقبض عضلات البطن والمؤخرة بقوة للداخل (Hollow Body Position)، حافظ على الوضعية لـ 30 إلى 60 ثانية مع تنفس منتظم.",
        mistakes: [
            "سقوط الحوض لأسفل وتقوس أسفل الظهر",
            "رفع المؤخرة للأعلى كالهرم مما يفقد البطن التوتر"
        ],
        breathing: "تنفس هادئ وعميق ومستمر دون حبس النفس.",
        alternatives: ["ex_ab_1", "ex_ab_2"]
    },

    // ===================================================
    // تمارين إضافية مطابقة لقوالب التصميم المعتمدة
    // ===================================================
    {
        id: "ex_ch_7",
        nameAr: "ضغط الصدر العلوي بالجهاز",
        nameEn: "Incline Chest Press Machine",
        muscle: "صدر",
        secondary: ["صدر علوي", "كتف أمامي", "ترايسبس"],
        equipment: "Incline Chest Press Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Chest-Press-Machine.gif",
        setup: "اضبط المقعد بحيث تكون المقابض بمستوى أعلى الصدر، مع تثبيت الظهر والقدمين جيداً.",
        execution: "ادفع المقابض للأمام وللأعلى بتحكم حتى اقتراب فرد الذراعين، ثم عد ببطء دون ارتطام الأوزان.",
        mistakes: ["رفع الكتفين للأعلى أثناء الدفع", "إفلات الوزن سريعاً في النزول"],
        breathing: "زفير عند الدفع، وشهيق عند العودة.",
        alternatives: ["ex_ch_3", "ex_ch_5"]
    },
    {
        id: "ex_ch_8",
        nameAr: "جهاز تفتيح الصدر (فلاي ماشين)",
        nameEn: "Fly Machine",
        muscle: "صدر",
        secondary: ["صدر أوسط"],
        equipment: "Pec Deck / Fly Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pec-Deck-Fly.gif",
        setup: "اضبط المقعد بحيث تكون الذراعان بموازاة منتصف الصدر تقريباً مع ثني خفيف ثابت في الكوعين.",
        execution: "ضم الذراعين للأمام واعصر عضلات الصدر لثانية، ثم افتح ببطء حتى الإطالة المريحة.",
        mistakes: ["انفصال الظهر عن المسند", "ثني وفرد الكوعين أثناء التمرين"],
        breathing: "زفير عند الضم، وشهيق عند الفتح.",
        alternatives: ["ex_ch_4", "ex_ch_5"]
    },
    {
        id: "ex_bk_7",
        nameAr: "سحب عالي بقبضة ضيقة",
        nameEn: "Close-Grip Lat Pulldown",
        muscle: "ظهر",
        secondary: ["مجانس", "بايسبس"],
        equipment: "Lat Pulldown Machine (V-Bar / Narrow Grip)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Close-Grip-Lat-Pulldown.gif",
        setup: "ثبت الفخذين تحت الوسادة وامسك المقبض الضيق مع استقامة الصدر.",
        execution: "اسحب المقبض نحو أعلى الصدر بقيادة الكوعين لأسفل الجسم، ثم اصعد بتحكم حتى استطالة الظهر.",
        mistakes: ["أرجحة الجذع للخلف بقوة", "سحب الوزن بالذراعين فقط"],
        breathing: "زفير عند السحب، وشهيق عند الصعود.",
        alternatives: ["ex_bk_1", "ex_bk_4"]
    },
    {
        id: "ex_bk_8",
        nameAr: "سحب ظهر سفلي (لو رو)",
        nameEn: "Low Row",
        muscle: "ظهر",
        secondary: ["أسفل المجانس", "وسط الظهر"],
        equipment: "Low Row Machine / Cable",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2022/02/Plate-Loaded-Seated-Row.gif",
        setup: "اجلس بثبات مع إلصاق الصدر بالمسند أو تثبيت القدمين، وأمسك المقابض السفلية.",
        execution: "اسحب المقابض باتجاه الخصر مع ضغط لوحي الكتف للخلف، ثم عد ببطء دون تقوس الظهر.",
        mistakes: ["رفع الكتفين للأعلى", "التأرجح بالظهر"],
        breathing: "زفير أثناء السحب، وشهيق أثناء المد.",
        alternatives: ["ex_bk_4", "ex_bk_9"]
    },
    {
        id: "ex_bk_9",
        nameAr: "سحب تي بار (T-Bar Row)",
        nameEn: "T-Bar Row",
        muscle: "ظهر",
        secondary: ["سمك الظهر", "ترابيس", "كتف خلفي"],
        equipment: "T-Bar Row Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Lever-T-bar-Row.gif",
        setup: "ثبت الصدر على المسند (أو انحنِ بزاوية 45 درجة مع ظهر مستقيم) وأمسك المقابض.",
        execution: "اسحب الوزن نحو الصدر/البطن مع عصر لوحي الكتف معاً، ثم انزل ببطء.",
        mistakes: ["تقوس أسفل الظهر", "استخدام الدفع بالقدمين"],
        breathing: "زفير عند السحب، وشهيق عند النزول.",
        alternatives: ["ex_bk_8", "ex_bk_4"]
    },
    {
        id: "ex_bk_10",
        nameAr: "تمديد الظهر (باك إكستنشن)",
        nameEn: "Back Extension",
        muscle: "ظهر",
        secondary: ["قطنية", "مؤخرة", "أفخاذ خلفية"],
        equipment: "Hyperextension Bench",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Weighted-Back-Extension.gif",
        setup: "اضبط الوسادة أسفل مفصل الورك مباشرة بحيث يتحرك الجذع بحرية مع استقامة العمود الفقري.",
        execution: "انزل بالجذع للأسفل بتحكم ثم اصعد حتى استقامة الجسم فقط دون المبالغة في تقوس الظهر للخلف.",
        mistakes: ["الصعود المفرط وتقويس أسفل الظهر للخلف", "تقوس العمود الفقري أثناء النزول"],
        breathing: "شهيق في النزول، وزفير في الصعود.",
        alternatives: ["ex_lg_2", "ex_bk_8"]
    },
    {
        id: "ex_sh_7",
        nameAr: "ضغط الكتف بالجهاز",
        nameEn: "Shoulder Press Machine",
        muscle: "أكتاف",
        secondary: ["كتف أمامي", "ترايسبس"],
        equipment: "Shoulder Press Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Shoulder-Press.gif",
        setup: "اضبط المقعد لتكون المقابض بمحاذاة الأذنين أو أعلى الكتف مباشرة، مع تثبيت الظهر بالمسند.",
        execution: "ادفع المقابض للأعلى حتى قبل قفل الكوعين بقليل، ثم انزل ببطء وتحكم.",
        mistakes: ["تقويس أسفل الظهر عن المسند", "قفل الكوعين بقوة في الأعلى"],
        breathing: "زفير عند الدفع للأعلى، وشهيق عند النزول.",
        alternatives: ["ex_sh_1", "ex_sh_2"]
    },
    {
        id: "ex_sh_8",
        nameAr: "رفرفة أمامية بالدمبل",
        nameEn: "Dumbbell Front Raise",
        muscle: "أكتاف",
        secondary: ["كتف أمامي"],
        equipment: "Dumbbells",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Front-Raise.gif",
        setup: "قف باستقامة مع مسك الدمبلز أمام الفخذين وثني خفيف جداً في الكوعين.",
        execution: "ارفع الدمبلز للأمام حتى مستوى الكتف دون أرجحة الجذع، ثم انزل ببطء.",
        mistakes: ["التأرجح بالظهر", "رفع الوزن أعلى بكثير من مستوى الكتف"],
        breathing: "زفير عند الرفع، وشهيق عند النزول.",
        alternatives: ["ex_sh_9", "ex_sh_7"]
    },
    {
        id: "ex_sh_9",
        nameAr: "رفرفة أمامية بالكيبل",
        nameEn: "Cable Front Raise",
        muscle: "أكتاف",
        secondary: ["كتف أمامي"],
        equipment: "Cable Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Cable-Front-Raise.gif",
        setup: "قف وظهرك للجهاز مع مسك المقبض أو الحبل من البكرة السفلية بين الساقين أو بيد واحدة.",
        execution: "ارفع الذراع للأمام حتى مستوى الكتف مع ثبات الجذع، ثم انزل بتحكم.",
        mistakes: ["الميلان للخلف بالظهر", "إفلات المقاومة عند النزول"],
        breathing: "زفير عند الرفع، وشهيق عند النزول.",
        alternatives: ["ex_sh_8", "ex_sh_7"]
    },
    {
        id: "ex_sh_10",
        nameAr: "سحب الكتف الخلفي (رير دلت رو)",
        nameEn: "Rear Delt Row",
        muscle: "أكتاف",
        secondary: ["كتف خلفي", "أعلى الظهر"],
        equipment: "Cable / Machine / Dumbbells",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2022/01/Dumbbell-Rear-Delt-Row.gif",
        setup: "اجلس أو قف بثبات مع سحب الكوعين بزاوية عريضة (45-70 درجة) بعيداً عن الجذع.",
        execution: "اسحب الوزن للخلف نحو مستوى الكتف مع عصر الكتف الخلفي، ثم عد ببطء.",
        mistakes: ["تحويل السحب لأسفل نحو الخصر (يشغل المجانس)", "التأرجح بالجسم"],
        breathing: "زفير أثناء السحب، وشهيق عند العودة.",
        alternatives: ["ex_sh_6", "ex_sh_5"]
    },
    {
        id: "ex_lg_7",
        nameAr: "ثني أرجل خلفي جالساً",
        nameEn: "Seated Leg Curl",
        muscle: "أرجل",
        secondary: ["أفخاذ خلفية Hamstrings"],
        equipment: "Seated Leg Curl Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/08/Seated-Leg-Curl.gif",
        setup: "اضبط مسند الظهر ووسادة الفخذ العلوية لتثبيت الساقين، وضع الوسادة السفلية خلف الكاحل.",
        execution: "اثنِ الساقين للأسفل والخلف بأقصى مدى ممكن، اعصر الأوتار الخلفية ثم عد ببطء.",
        mistakes: ["عدم تثبيت وسادة الفخذ بإحكام", "الرجوع السريع بالوزن"],
        breathing: "زفير عند الثني، وشهيق عند الفرد.",
        alternatives: ["ex_lg_5", "ex_lg_2"]
    },
    {
        id: "ex_lg_8",
        nameAr: "تمارين الطعن (لانجز)",
        nameEn: "Lunges",
        muscle: "أرجل",
        secondary: ["فخذ أمامي", "مؤخرة", "توازن"],
        equipment: "Bodyweight / Dumbbells",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lunge.gif",
        setup: "قف باستقامة وتقدم خطوة واسعة للأمام مع إبقاء الجذع مشدوداً.",
        execution: "انزل بالركبة الخلفية نحو الأرض حتى تصنع الركبتان زاوية 90 درجة، ثم ادفع بكعب القدم الأمامية للوقوف.",
        mistakes: ["تجاوز الركبة الأمامية لأصابع القدم بشدة مع رفع الكعب", "انحراف الركبة للداخل"],
        breathing: "شهيق أثناء النزول، وزفير عند الصعود.",
        alternatives: ["ex_lg_6", "ex_lg_3"]
    },
    {
        id: "ex_lg_9",
        nameAr: "دفع الورك بالجهاز (هيب ثراست)",
        nameEn: "Hip Thrust Machine",
        muscle: "أرجل",
        secondary: ["مؤخرة Glutes", "أفخاذ خلفية"],
        equipment: "Hip Thrust Machine / Barbell",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Hip-Thrust.gif",
        setup: "ثبت أعلى الظهر على المسند، والقدمين بعرض الكتفين، والحزام/الوسادة على عظمة الحوض.",
        execution: "ادفع الورك للأعلى بقوة حتى استقامة الجسم من الكتف للركبة مع عصر المؤخرة لثانية، ثم انزل بتحكم.",
        mistakes: ["تقويس أسفل الظهر في القمة", "فتح الركبتين للداخل"],
        breathing: "زفير عند الدفع للأعلى، وشهيق عند النزول.",
        alternatives: ["ex_lg_10", "ex_lg_7"]
    },
    {
        id: "ex_lg_10",
        nameAr: "ركلة المؤخرة بالكابل/الجهاز",
        nameEn: "Glute Kickback",
        muscle: "أرجل",
        secondary: ["مؤخرة Glutes", "أفخاذ خلفية"],
        equipment: "Cable / Glute Kickback Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Glute-Kickback-Machine.gif",
        setup: "ثبت الحزام في الكاحل أو استند على جهاز الركل الخلفي مع إبقاء الجذع ثابتاً.",
        execution: "ادفع الساق للخلف وللأعلى مع عصر عضلة المؤخرة في القمة دون تقويس أسفل الظهر.",
        mistakes: ["تقويس الظهر لرفع الساق أعلى", "استخدام سرعة الاندفاع"],
        breathing: "زفير أثناء الركل للخلف، وشهيق عند العودة.",
        alternatives: ["ex_lg_9", "ex_lg_7"]
    },
    {
        id: "ex_lg_11",
        nameAr: "سمانة واقف بالجهاز (كاف ريز)",
        nameEn: "Standing Calf Machine",
        muscle: "أرجل",
        secondary: ["عضلة السمانة Calves"],
        equipment: "Standing Calf Raise Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Standing-Calf-Raise.gif",
        setup: "قف مع وضع مقدمة القدمين على الحافة والكتفين تحت الوسادات مع استقامة الركبتين.",
        execution: "انزل بالكعبين للأسفل لأقصى إطالة، ثم ارفع على أطراف الأصابع لأعلى نقطة واعصر لثانية.",
        mistakes: ["القفز السريع دون توقف في الأسفل والأعلى", "ثني الركبتين"],
        breathing: "زفير عند الرفع، وشهيق عند النزول.",
        alternatives: ["ex_lg_12", "ex_lg_3"]
    },
    {
        id: "ex_lg_12",
        nameAr: "سمانة جالس بالجهاز",
        nameEn: "Seated Calf Machine",
        muscle: "أرجل",
        secondary: ["عضلة السمانة العميقة Soleus"],
        equipment: "Seated Calf Raise Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Seated-Calf-Raise.gif",
        setup: "اجلس وضع مقدمة القدمين على المنصة مع تثبيت وسادة الأوزان على الفخذين قرب الركبة.",
        execution: "انزل بالكعبين ببطء حتى أقصى إطالة ثم ادفع للأعلى بقوة وتوقف لثانية في القمة.",
        mistakes: ["تكرارات سريعة بنصف مدى حركي"],
        breathing: "زفير عند الرفع، وشهيق عند النزول.",
        alternatives: ["ex_lg_11"]
    },
    {
        id: "ex_arm_7",
        nameAr: "بايسبس بالدمبل واقفاً",
        nameEn: "Dumbbell Curl",
        muscle: "ذراعين",
        secondary: ["بايسبس", "ساعد"],
        equipment: "Dumbbells",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Curl.gif",
        setup: "قف باستقامة وامسك الدمبلز بجانبك مع تثبيت الكوعين بجانب الجذع.",
        execution: "ارفع الدمبلز للأعلى مع لف المعصم للخارج وعصر البايسبس في القمة، ثم انزل ببطء.",
        mistakes: ["أرجحة الظهر والميل للخلف", "تقدم الكوعين للأمام"],
        breathing: "زفير عند الرفع، وشهيق عند النزول.",
        alternatives: ["ex_arm_8", "ex_arm_10"]
    },
    {
        id: "ex_arm_8",
        nameAr: "بايسبس بالكيبل بار مستقيم",
        nameEn: "Straight Bar Cable Curl",
        muscle: "ذراعين",
        secondary: ["بايسبس"],
        equipment: "Cable Machine (Straight Bar)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/cable-curl.gif",
        setup: "امسك البار المتصل بالبكرة السفلية بقبضة بعرض الكتفين، وثبت الكوعين بجانبك.",
        execution: "اسحب البار للأعلى حتى انقباض البايسبس الكامل مع الحفاظ على الشد المستمر للكيبل، ثم انزل بتحكم.",
        mistakes: ["تحريك الكتفين والظهر", "إفلات السلك لأسفل بسرعة"],
        breathing: "زفير عند السحب للأعلى، وشهيق عند النزول.",
        alternatives: ["ex_arm_7", "ex_arm_9"]
    },
    {
        id: "ex_arm_9",
        nameAr: "بايسبس بالبار المستقيم",
        nameEn: "Barbell Curl",
        muscle: "ذراعين",
        secondary: ["بايسبس", "ساعد"],
        equipment: "Barbell",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Curl.gif",
        setup: "قف بثبات وامسك البار بقبضة بعرض الكتفين مع شد عضلات الكور.",
        execution: "ارفع البار نحو أعلى الصدر دون أرجحة الجذع، ثم أنزله بتحكم حتى فرد الذراعين.",
        mistakes: ["التأرجح بالظهر", "تقليص المدى الحركي"],
        breathing: "زفير عند الرفع، وشهيق عند النزول.",
        alternatives: ["ex_arm_2", "ex_arm_8"]
    },
    {
        id: "ex_arm_10",
        nameAr: "بايسبس بالجهاز",
        nameEn: "Biceps Curl Machine",
        muscle: "ذراعين",
        secondary: ["بايسبس"],
        equipment: "Biceps Curl Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Lever-Biceps-Curl.gif",
        setup: "اضبط ارتفاع المقعد لتكون الذراعان والكتفان مريحين على الوسادة والكوعان بمحاذاة محور الجهاز.",
        execution: "اثنِ الذراعين للأعلى واعصر البايسبس في القمة، ثم عد ببطء دون ارتطام الأوزان.",
        mistakes: ["رفع الكوعين عن الوسادة", "السرعة في الأداء"],
        breathing: "زفير عند الثني، وشهيق عند الفرد.",
        alternatives: ["ex_arm_11", "ex_arm_7"]
    },
    {
        id: "ex_arm_11",
        nameAr: "بايسبس بريتشر بالجهاز",
        nameEn: "Machine Preacher Curl",
        muscle: "ذراعين",
        secondary: ["الجزء السفلي والرأس القصير للبايسبس"],
        equipment: "Preacher Curl Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Preacher-Curl.gif",
        setup: "ثبت الجزء الخلفي من الذراعين على وسادة البريتشر المائلة، وأمسك المقابض بإحكام.",
        execution: "اسحب للأعلى حتى الانقباض التام ثم انزل ببطء حتى ما قبل قفل الكوعين بقليل.",
        mistakes: ["قفل المفاصل بقوة في الأسفل", "رفع الإبط عن الوسادة"],
        breathing: "زفير في الصعود، وشهيق في النزول.",
        alternatives: ["ex_arm_10", "ex_arm_7"]
    },
    {
        id: "ex_arm_12",
        nameAr: "بايسبس شاكوش بالحبل (كيبل هامر)",
        nameEn: "Cable Rope Hammer Curl",
        muscle: "ذراعين",
        secondary: ["براكياليس", "ساعد"],
        equipment: "Cable Machine (Rope)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/rope-bicep-curls.gif",
        setup: "امسك طرفي الحبل بالبكرة السفلية بقبضة محايدة وثبت الكوعين بجانب جسمك.",
        execution: "اسحب الحبل للأعلى مع ثبات المعصمين واعصر العضلة في الأعلى، ثم انزل بتحكم.",
        mistakes: ["تأرجح الجذع", "تدوير المعصم للخارج"],
        breathing: "زفير عند السحب، وشهيق عند النزول.",
        alternatives: ["ex_arm_3", "ex_arm_8"]
    },
    {
        id: "ex_arm_13",
        nameAr: "ترايسبس بار مستقيم بالكيبل",
        nameEn: "Straight Bar Triceps Pushdown",
        muscle: "ذراعين",
        secondary: ["ترايسبس"],
        equipment: "Cable Machine (Straight Bar)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Pushdown.gif",
        setup: "اضبط البكرة بالأعلى، امسك البار المستقيم بقبضة بعرض الكتفين وثبت الكوعين بجانبك.",
        execution: "ادفع البار للأسفل حتى فرد الذراعين وعصر الترايسبس، ثم اصعد ببطء حتى زاوية 90 درجة.",
        mistakes: ["تحريك الكوعين للأمام", "استخدام وزن الجسم بالانحناء فوق البار"],
        breathing: "زفير عند الدفع للأسفل، وشهيق عند الصعود.",
        alternatives: ["ex_arm_4", "ex_arm_15"]
    },
    {
        id: "ex_arm_14",
        nameAr: "ترايسبس بالحبل فوق الرأس",
        nameEn: "Overhead Rope Triceps Extension",
        muscle: "ذراعين",
        secondary: ["الرأس الطويل للترايسبس"],
        equipment: "Cable Machine (Rope)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/04/Cable-Rope-Overhead-Triceps-Extension.gif",
        setup: "أدر ظهرك للكيبل، امسك الحبل بيديك خلف رأسك ومِل بجذعك قليلاً للأمام مع تثبيت الكوعين للأعلى.",
        execution: "افرد الذراعين للأمام والأعلى حتى تمام الانقباض، ثم عد للخلف ببطء لإطالة الرأس الطويل.",
        mistakes: ["تباعد الكوعين للخارج بشدة", "تقويس أسفل الظهر"],
        breathing: "زفير عند الفرد، وشهيق عند الثني للخلف.",
        alternatives: ["ex_arm_6", "ex_arm_4"]
    },
    {
        id: "ex_arm_15",
        nameAr: "ترايسبس بالجهاز",
        nameEn: "Triceps Extension Machine",
        muscle: "ذراعين",
        secondary: ["ترايسبس"],
        equipment: "Triceps Machine",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/04/Lever-Tricep-Extension.gif",
        setup: "اجلس وثبت الكوعين على الوسادة وأمسك المقابض بزاوية مريحة.",
        execution: "ادفع أو افرد الذراعين بالكامل مع عصر الترايسبس، ثم عد بتحكم دون ارتطام الأوزان.",
        mistakes: ["رفع المرفقين عن الوسادة", "السرعة في الحركة السلبية"],
        breathing: "زفير عند الدفع/الفرد، وشهيق عند الرجوع.",
        alternatives: ["ex_arm_4", "ex_arm_13"]
    },

    // ===================================================
    // تمارين الكارديو والأجهزة الهوائية (Cardio Machines)
    // ===================================================
    {
        id: "ex_cardio_treadmill",
        nameAr: "السير الكهربائي — مشي مائل أو جري (تريدميل)",
        nameEn: "Treadmill (Incline Walk / Jog)",
        muscle: "كارديو",
        secondary: ["القلب والأوعية الدموية", "عضلات الأرجل والمؤخرة", "حرق الدهون"],
        equipment: "جهاز السير الكهربائي (Treadmill)",
        gif: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Treadmill-gym.jpg/960px-Treadmill-gym.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        setup: "قف على جانبي الحزام أولاً، ثبّت مشبك الأمان بالملابس، اضبط السرعة على 3 كم/س والميلان المناسب لهدفك (ميلان 6-12 لحرق الدهون، أو 1-2 للجري) ثم ابدأ.",
        execution: "امشِ أو اجرِ باستقامة الجذع والنظر للأمام مع تحريك الذراعين بحرية بجانب الجسم بزاوية 90 درجة دون التعلق المستمر بالمقابض لضمان أقصى معدل حرق.",
        mistakes: [
            "الإمساك بمقابض الجهاز طوال التمرين مما يقلل السعرات المحروقة بنحو 30%",
            "الانحناء للأمام نحو الشاشة وإجهاد أسفل الظهر والرقبة",
            "زيادة السرعة فجأة دون تدرج الإحماء أو النزول قبل توقف الحزام"
        ],
        breathing: "تنفس عميق ومنتظم عبر الأنف والفم (إيقاع خطوتين شهيق وخطوتين زفير).",
        alternatives: ["ex_cardio_cycle", "ex_cardio_elliptical"]
    },
    {
        id: "ex_cardio_cycle",
        nameAr: "الدراجة الثابتة / السايكل (Stationary Bike)",
        nameEn: "Stationary Bike / Spin Cycle",
        muscle: "كارديو",
        secondary: ["عضلة القلب", "الفخذ الأمامي Quads", "السمانة بدون إجهاد الركبة"],
        equipment: "الدراجة الثابتة / السايكل (Stationary Cycle)",
        gif: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Stationary_bikes_at_a_gym.jpg/960px-Stationary_bikes_at_a_gym.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        setup: "اضبط ارتفاع المقعد ليصبح بمستوى عظمة الورك عند وقوفك بجانب الدراجة بحيث تنثني ركبتك قليلاً (15-20 درجة) عند وصول البدال لأدنى نقطة.",
        execution: "أبقِ الجذع مستقراً والكتفين مسترخيين، واضغط بالبدال بشكل دائري متواصل بمعدل دوران ثابت (70-90 RPM) مع تدرج المقاومة حسب مستواك.",
        mistakes: [
            "انخفاض المقعد أكثر من اللازم مما يضغط على مفصل الركبة",
            "ارتفاع المقعد المبالغ فيه مما يسبب تمايل الحوض يميناً ويساراً",
            "تدوير بدون مقاومة تذكر أو تقويس الظهر على المقود"
        ],
        breathing: "شهيق عميق للبطن والصدر وزفير مريح متناسق مع وتيرة التبديل.",
        alternatives: ["ex_cardio_elliptical", "ex_cardio_treadmill"]
    },
    {
        id: "ex_cardio_elliptical",
        nameAr: "جهاز الأوبتكال البيضاوي (Elliptical)",
        nameEn: "Elliptical Cross-Trainer",
        muscle: "كارديو",
        secondary: ["جسم كامل", "أفخاذ ومؤخرة", "أكتاف وظهر بدون صدمات مفاصل"],
        equipment: "جهاز الأوبتكال (Elliptical Trainer)",
        gif: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Elliptical_machine.jpg/960px-Elliptical_machine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        setup: "اصعد عندما تتوقف الدواسات واضبط كامل باطن القدم على الدواسة، ثم أمسك المقابض المتحركة بارتخاء الكتفين واستقامة الظهر.",
        execution: "حرك الدواسات بانسيابية مع الدفع والسحب بالذراعين بتناغم كامل، واضغط بكعب القدم للأسفل لتفعيل المؤخرة والأفخاذ مع إبقاء البطن مشدوداً.",
        mistakes: [
            "رفع الكعبين والأداء على أطراف الأصابع مما يسبب تنميل القدم وإجهاد السمانة",
            "إسناد وزن الجسم على المقابض الثابتة بدلاً من استخدام عضلات الجسم",
            "تقويس الظهر للأمام أثناء الإجهاد"
        ],
        breathing: "تنفس إيقاعي منتظم (شهيق عبر الأنف وزفير من الفم) مع شد خفيف للكور.",
        alternatives: ["ex_cardio_cycle", "ex_cardio_treadmill"]
    },

    // ===================================================
    // التمارين المنزلية بدون أجهزة جيم (Home Workouts)
    // ===================================================
    {
        id: "ex_hm_pushup",
        nameAr: "تمرين الضغط المنزلي (Push-Up)",
        nameEn: "Home Push-Ups",
        muscle: "تمارين منزلية",
        secondary: ["الصدر", "الكتف الأمامي", "الترايسبس", "الكور"],
        equipment: "وزن الجسم (منزلي)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Push-Up.gif",
        setup: "ضع يديك على الأرض أوسع قليلاً من عرض الكتفين، واجعل الجسم خطاً مستقيماً واحداً من الرأس حتى الكعبين مع شد البطن والمؤخرة.",
        execution: "انزل بصدرك ببطء نحو الأرض مع ثني المرفقين بزاوية 45 درجة للخلف حتى يقترب الصدر من الأرض، ثم ادفع بقوة حتى فرد الذراعين.",
        mistakes: [
            "تهدل الحوض لأسفل أو رفع المؤخرة عالياً",
            "فتح الكوعين بزاوية 90 درجة مما يرهق مفصل الكتف"
        ],
        breathing: "شهيق أثناء النزول للأسفل، وزفير قوي عند الدفع للأعلى.",
        alternatives: ["ex_hm_incline_pushup", "ex_hm_dips"]
    },
    {
        id: "ex_hm_incline_pushup",
        nameAr: "ضغط مائل على الحائط أو الكرسي (للمبتدئين)",
        nameEn: "Incline / Wall Push-Ups",
        muscle: "تمارين منزلية",
        secondary: ["الصدر", "الترايسبس", "ثبات الكتف"],
        equipment: "حائط / طاولة ثابتة / كرسي متين",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Incline-Push-Up.gif",
        setup: "استند بيديك على حافة طاولة متينة أو على الحائط بمستوى الصدر وأرجع قدميك للخلف بزاوية مائلة مع شد الجذع.",
        execution: "اثنِ المرفقين بزاوية 45 درجة وأنزل صدرك نحو السطح بتحكم، ثم ادفع جسمك للعودة للوضع المستقيم مع عصر الصدر.",
        mistakes: [
            "الوقوف على سطح منزلق غير ثابت",
            "تقويس أسفل الظهر بدلاً من شد البطن"
        ],
        breathing: "شهيق عند النزول، وزفير عند الدفع.",
        alternatives: ["ex_hm_pushup", "ex_hm_dips"]
    },
    {
        id: "ex_hm_squat",
        nameAr: "سكوات منزلي بوزن الجسم",
        nameEn: "Home Bodyweight Squat",
        muscle: "تمارين منزلية",
        secondary: ["الأفخاذ الأمامية", "المؤخرة Glutes", "الكور"],
        equipment: "وزن الجسم (أو حقيبة ظهر بكتب لزيادة المقاومة)",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/05/Bodyweight-Squat.gif",
        setup: "قف بعرض الكتفين مع تدوير أطراف الأصابع للخارج قليلاً، واجعل صدرك مرفوعاً وذراعيك للأمام للتوازن.",
        execution: "ابدأ بدفع الورك للخلف والجلوس للأسفل كأنك تجلس على كرسي حتى يتوازى الفخذ مع الأرض، ثم ادفع بكعبيك للوقوف وعصر المؤخرة.",
        mistakes: [
            "انحراف الركبتين للداخل",
            "رفع الكعبين عن الأرض أثناء النزول"
        ],
        breathing: "شهيق عميق قبل وأثناء النزول، وزفير قوي أثناء الصعود.",
        alternatives: ["ex_hm_lunge", "ex_hm_wallsit"]
    },
    {
        id: "ex_hm_lunge",
        nameAr: "تمارين الطعن المنزلي بالتبادل (لانجز)",
        nameEn: "Home Alternating Lunges",
        muscle: "تمارين منزلية",
        secondary: ["الفخذ الأمامي", "المؤخرة", "توازن الحوض"],
        equipment: "وزن الجسم / زجاجتا ماء",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lunge.gif",
        setup: "قف باستقامة وضع يديك على خصرك أو بجانبك وخذ خطوة واسعة للأمام أو للخلف.",
        execution: "اخفض الركبة الخلفية حتى تقترب من الأرض وتشكل الركبتان زاوية 90 درجة، ثم ادفع بكعب القدم الأمامية للوقوف وبدل الساق.",
        mistakes: [
            "اندفاع الركبة الأمامية بعيداً أمام أصابع القدم",
            "سقوط الجذع للأمام وفقدان التوازن"
        ],
        breathing: "شهيق أثناء النزول، وزفير عند الدفع للأعلى.",
        alternatives: ["ex_hm_squat", "ex_hm_bridge"]
    },
    {
        id: "ex_hm_row",
        nameAr: "سحب ظهر بيد واحدة (بدمبل أو زجاجة ماء/شنطة)",
        nameEn: "Single-Arm Home Row",
        muscle: "تمارين منزلية",
        secondary: ["الظهر المجانس", "وسط الظهر", "البايسبس"],
        equipment: "دمبل منزلي أو حقيبة أوزان / زجاجة كبيرة + كرسي",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Row.gif",
        setup: "ضع ركبة واحدة ويداً على كرسي أو سرير مستوٍ بحيث يكون الظهر موازياً للأرض ومستقيماً، وامسك المقاومة باليد الحرة.",
        execution: "اسحب الوزن بقيادة الكوع باتجاه الورك واعصر لوح الكتف في القمة، ثم أنزله بتحكم حتى أقصى إطالة للظهر.",
        mistakes: [
            "تدوير الجذع مع السحب",
            "رفع الكتف للأعلى بدلاً من السحب للخلف"
        ],
        breathing: "زفير أثناء السحب، وشهيق عند الإطالة.",
        alternatives: ["ex_hm_superman", "ex_cs_band_row"]
    },
    {
        id: "ex_hm_dips",
        nameAr: "ترايسبس ديبس على الكرسي أو الأريكة",
        nameEn: "Chair Triceps Dips",
        muscle: "تمارين منزلية",
        secondary: ["الترايسبس", "الكتف الأمامي", "أسفل الصدر"],
        equipment: "كرسي ثابت أو أريكة متينة",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Bench-Dips.gif",
        setup: "اجلس على حافة كرسي ثابت، ضع راحتي يديك بجانب الوركين والأصابع للأمام، وتقدم بقدميك للأمام.",
        execution: "اثنِ الكوعين للخلف بزاوية 90 درجة مع إبقاء الظهر قريباً من حافة الكرسي، ثم ادفع بكفيك للأعلى حتى فرد الذراعين وعصر الترايسبس.",
        mistakes: [
            "ابتعاد الجسم عن الكرسي مما يضغط على مفصل الكتف",
            "غرق الكتفين للأعلى نحو الأذنين"
        ],
        breathing: "شهيق أثناء النزول، وزفير عند الدفع للأعلى.",
        alternatives: ["ex_hm_pushup", "ex_hm_incline_pushup"]
    },
    {
        id: "ex_hm_bridge",
        nameAr: "جسر المؤخرة والأرداف الأرضي (Glute Bridge)",
        nameEn: "Floor Glute Bridge",
        muscle: "تمارين منزلية",
        secondary: ["المؤخرة Glutes", "الأفخاذ الخلفية", "أسفل الظهر"],
        equipment: "سجادة أرضية",
        gif: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Stretching_1200830.jpg/960px-Stretching_1200830.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        setup: "استلقِ على ظهرك مع ثني الركبتين وتثبيت القدمين على الأرض بعرض الكتفين والذراعين ممدودتين بجانبك.",
        execution: "ادفع عبر كعبي القدمين وارفع الحوض للأعلى حتى يصبح الجسم خطاً مستقيماً من الكتفين للركبتين، اعصر المؤخرة لثانيتين ثم انزل ببطء.",
        mistakes: [
            "تقويس أسفل الظهر فوق الحد الطبيعي في القمة",
            "الدفع بأصابع القدم بدلاً من الكعبين"
        ],
        breathing: "زفير أثناء رفع الحوض وعصر العضلة، وشهيق عند النزول.",
        alternatives: ["ex_hm_lunge", "ex_hm_squat"]
    },
    {
        id: "ex_hm_superman",
        nameAr: "تمديد الظهر الأرضي (سوبرمان)",
        nameEn: "Superman Back Extension",
        muscle: "تمارين منزلية",
        secondary: ["القطنية", "أعلى الظهر", "المؤخرة"],
        equipment: "سجادة أرضية",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/Superman.gif",
        setup: "استلقِ على بطنك مع مد الذراعين للأمام واستقامة الساقين للخلف والنظر للأسفل لحماية الرقبة.",
        execution: "ارفع الصدر والذراعين والساقين بضعة سنتيمترات عن الأرض بتحكم من خلال شد الظهر والمؤخرة، اثبت لثانية ثم انزل بهدوء.",
        mistakes: [
            "رفع الرأس للخلف وإجهاد فقرات الرقبة",
            "الخطف السريع بدلاً من التحكم العضلي"
        ],
        breathing: "زفير عند الرفع والثبات، وشهيق أثناء النزول.",
        alternatives: ["ex_hm_row", "ex_hm_bridge"]
    },
    {
        id: "ex_hm_plank",
        nameAr: "تمرين البلانك المنزلي للبطن والكور",
        nameEn: "Home Forearm Plank",
        muscle: "تمارين منزلية",
        secondary: ["عضلات البطن العميقة", "الظهر", "ثبات الكتف"],
        equipment: "سجادة أرضية",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/02/plank.gif",
        setup: "ارتكز على الساعدين تحت الكتفين وأصابع القدمين مع شد عضلات البطن والمؤخرة لإبقاء العمود الفقري محايداً.",
        execution: "حافظ على ثبات الجسم كلوح مستقيم لمدة 30 إلى 60 ثانية دون هبوط الحوض أو ارتفاع المؤخرة.",
        mistakes: [
            "سقوط أسفل الظهر وتقوسه",
            "حبس النفس أثناء الثبات"
        ],
        breathing: "تنفس عميق منتظم ومستمر طوال مدة الثبات.",
        alternatives: ["ex_cs_dead_bug", "ex_hm_superman"]
    },
    {
        id: "ex_hm_calf",
        nameAr: "رفع السمانة المنزلي على الدرج أو الأرض",
        nameEn: "Stair Standing Calf Raise",
        muscle: "تمارين منزلية",
        secondary: ["عضلة السمانة Calves", "ثبات الكاحل"],
        equipment: "درجة سلم أو عتبة ثابتة",
        gif: "https://fitnessprogramer.com/wp-content/uploads/2021/06/Standing-Calf-Raise.gif",
        setup: "قف بمقدمة قدميك على حافة درجة سلم وأمسك الدرابزين أو الحائط للتوازن.",
        execution: "انزل بالكعبين للأسفل ببطء لإطالة السمانة، ثم ادفع بقوة على أطراف الأصابع للأعلى واعصر العضلة لثانية في القمة.",
        mistakes: [
            "النزول والارتداد السريع دون توقف",
            "ثني الركبتين أثناء الصعود"
        ],
        breathing: "زفير عند الصعود للأعلى، وشهيق أثناء النزول.",
        alternatives: ["ex_hm_squat", "ex_hm_wallsit"]
    },
    {
        id: "ex_hm_wallsit",
        nameAr: "الجلوس الثابت على الحائط (Wall Sit)",
        nameEn: "Wall Sit Isometric Hold",
        muscle: "تمارين منزلية",
        secondary: ["الفخذ الأمامي", "التحمل العضلي للأرجل"],
        equipment: "حائط مستوٍ",
        gif: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Airline_position.svg/960px-Airline_position.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        setup: "أسند كامل ظهرك ورأسك للحائط وانزل للأسفل حتى يصبح الفخذان موازيين للأرض بزاوية 90 درجة في الركبتين.",
        execution: "أبقِ الوزن موزعاً على الكعبين واليدين بعيدتين عن الفخذين واثبت من 30 إلى 60 ثانية مع التنفس الهادئ.",
        mistakes: [
            "الضغط باليدين على الفخذين لتخفيف الحمل",
            "تقدم الركبتين أمام القدمين بشكل مفرط"
        ],
        breathing: "تنفس منتظم وعميق مع تجنب كتم النفس.",
        alternatives: ["ex_hm_squat", "ex_hm_lunge"]
    },
    {
        id: "ex_hm_jacks",
        nameAr: "كارديو منزلي: قفز النجم (Jumping Jacks)",
        nameEn: "Home Jumping Jacks Cardio",
        muscle: "تمارين منزلية",
        secondary: ["حرق الدهون", "اللياقة القلبية", "الأكتاف والأرجل"],
        equipment: "وزن الجسم (منزلي)",
        gif: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Elementary_school_students_conduct_jumping_jacks_to_warm_up_USMC-120214-M-MA421-288.jpg/960px-Elementary_school_students_conduct_jumping_jacks_to_warm_up_USMC-120214-M-MA421-288.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
        setup: "قف باستقامة مع ضم القدمين والذراعين بجانبي الجسم وشد البطن برفق.",
        execution: "اقفز برشاقة لفتح الساقين للجانبين مع رفع الذراعين فوق الرأس، ثم اقفز عائداً لوضع البداية بوتيرة منتظمة (أو خطوة جانبية بدون قفز لتخفيف الحمل على المفاصل).",
        mistakes: [
            "الهبوط على الكعبين بعنف بدلاً من أطراف القدمين المرنة",
            "شد الرقبة والكتفين للأعلى"
        ],
        breathing: "تنفس إيقاعي مستمر مع كل قفزتين.",
        alternatives: ["ex_hm_squat", "ex_cardio_treadmill"]
    },

    // ===================================================
    // تأهيل وتمارين ما بعد الولادة القيصرية (Post-C-Section)
    // ===================================================
    {
        id: "ex_cs_breathing",
        nameAr: "التنفس البطني العميق 360° وتنشيط الجدار الداخلي",
        nameEn: "360° Diaphragmatic Breathing",
        muscle: "بعد الولادة القيصرية",
        secondary: ["الحجاب الحاجز", "البطن المستعرضة TVA", "استرخاء قاع الحوض"],
        equipment: "سجادة أرضية أو السرير (مسموح بعد موافقة الطبيب)",
        gif: buildCSectionExerciseSvg("breathing"),
        breathPattern: { inhaleSec: 4, holdSec: 1, exhaleSec: 6, labelAr: "شهيق 4ث • ثبات 1ث • زفير وشد لطيف 6ث", labelEn: "4s Inhale • 1s Pause • 6s Exhale" },
        setup: "استلقِ على ظهرك مع ثني الركبتين وإراحة القدمين أو اجلسي باستقامة، وضعي يداً على الصدر والأخرى على أسفل الأضلاع والبطن.",
        execution: "خذي شهيقاً هادئاً عبر الأنف لمدة 4 ثوانٍ لتوسيع القفص الصدري والبطن 360 درجة (مع إرخاء قاع الحوض)، ثم أخرجي زفيراً طويلاً 6 ثوانٍ مع سحب أسفل البطن للداخل بلطف نحو العمود الفقري كأنك تغلقين سحاباً من الأسفل للأعلى.",
        mistakes: [
            "رفع الأكتاف والصدر للأعلى فقط دون تمدد البطن والأضلاع الجانبية",
            "الشد العنيف أو كتم النفس مما يرفع الضغط داخل البطن على موضع الجرح"
        ],
        breathing: "شهيق أنفي بطيء للبطن والأضلاع (4 ثوانٍ) وزفير فموي بطيء مع تفعيل خفيف للكور (6 ثوانٍ).",
        alternatives: ["ex_cs_pelvic_floor", "ex_cs_pelvic_tilt"]
    },
    {
        id: "ex_cs_pelvic_floor",
        nameAr: "تمارين قاع الحوض الآمنة (كيجل مع الزفير)",
        nameEn: "Postpartum Pelvic Floor (Kegel)",
        muscle: "بعد الولادة القيصرية",
        secondary: ["عضلات قاع الحوض", "دعم المثانة وأسفل البطن"],
        equipment: "بدون أدوات (سجادة أو جلوس مريح)",
        gif: buildCSectionExerciseSvg("kegel"),
        breathPattern: { inhaleSec: 3, holdSec: 4, exhaleSec: 5, labelAr: "شهيق استرخاء 3ث • رفع قاع الحوض 4ث • زفير وإرخاء 5ث", labelEn: "3s Inhale • 4s Pelvic Lift • 5s Release" },
        setup: "اجلسي أو استلقي بوضعية محايدة مريحة للحوض مع إرخاء الفخذين والمؤخرة بالكامل.",
        execution: "أثناء الزفير البطيء، اقبضي وارفعي عضلات قاع الحوض برفق للداخل والأعلى (كإيقاف التبول بلطف) لـ 3-5 ثوانٍ، ثم أرخيها بالكامل تماماً مع الشهيق العميق بين كل تكرار.",
        mistakes: [
            "شد عضلات المؤخرة أو ضم الفخذين بدلاً من التركيز على عضلات قاع الحوض",
            "إهمال مرحلة الاسترخاء الكامل بين التكرارات (مما قد يسبب تشنج قاع الحوض)"
        ],
        breathing: "زفير لطيف أثناء الانقباض، وشهيق كامل للاسترخاء الكامل.",
        alternatives: ["ex_cs_breathing", "ex_cs_pelvic_tilt"]
    },
    {
        id: "ex_cs_pelvic_tilt",
        nameAr: "إمالة الحوض اللطيفة وتقوية أسفل البطن (Pelvic Tilt)",
        nameEn: "Gentle Supine Pelvic Tilt",
        muscle: "بعد الولادة القيصرية",
        secondary: ["البطن العميقة TVA", "تخفيف آلام أسفل الظهر", "دعم الانفصال العضلي"],
        equipment: "سجادة أرضية (بعد استشارة الطبيب 6+ أسابيع)",
        gif: buildCSectionExerciseSvg("tilt"),
        breathPattern: { inhaleSec: 3, holdSec: 3, exhaleSec: 4, labelAr: "شهيق 3ث • زفير وإمالة الحوض لملامسة الأرض 3ث", labelEn: "3s Inhale • 3s Tilt & Press • 4s Release" },
        setup: "استلقِ على ظهرك مع ثني الركبتين وتثبيت القدمين على الأرض، والظهر في وضع مريح غير مقوس.",
        execution: "مع الزفير، أملِ الحوض برفق نحو الأعلى لإغلاق الفراغ تحت أسفل الظهر ليلامس السجادة بنعومة مع شد خفيف في عضلات البطن العميقة لـ 3 ثوانٍ، ثم أرخي مع الشهيق. توقفي فوراً عند الشعور بأي شد في الجرح.",
        mistakes: [
            "الدفع القوي بالقدمين ورفع المؤخرة عن الأرض مبكراً",
            "حدوث انتفاخ أو تقبب في منتصف البطن (Doming/Coning) — خففي الشد إذا ظهر"
        ],
        breathing: "زفير عند إمالة الحوض وتسطيح أسفل الظهر، وشهيق عند العودة.",
        alternatives: ["ex_cs_breathing", "ex_cs_dead_bug"]
    },
    {
        id: "ex_cs_dead_bug",
        nameAr: "انزلاق الكعب الآمن / تعديل الحشرة الميتة للقيصرية",
        nameEn: "Postpartum Heel Slides / Modified Dead Bug",
        muscle: "بعد الولادة القيصرية",
        secondary: ["البطن العميقة", "تثبيت الحوض", "علاج الانفصال العضلي"],
        equipment: "سجادة أرضية",
        gif: buildCSectionExerciseSvg("heel_slide"),
        breathPattern: { inhaleSec: 3, holdSec: 1, exhaleSec: 4, labelAr: "زفير 4ث أثناء مد الكعب للأمام • شهيق 3ث عند السحب", labelEn: "4s Exhale Slide Out • 3s Inhale Return" },
        setup: "استلقِ على ظهرك مع ثني الركبتين والقدمين على السجادة (بدون رفع الرجلين في الهواء في البداية)، واضبطي التنفس العميق أولاً.",
        execution: "مع الزفير وتثبيت أسفل البطن للداخل بلطف، حرّكي كعب قدم واحدة منزلقاً على الأرض للأمام ثم أرجعيه مع الشهيق قبل تبديل الساق. في المراحل المتقدمة (12+ أسبوع بعد التأكد من عدم وجود تحدب بالبطن) يمكن تعديله لحركة Dead Bug الكاملة.",
        mistakes: [
            "رفع الساقين معاً للأعلى قبل أن يستعيد الكور قدرته على تثبيت أسفل الظهر",
            "ظهور بروز طولي في خط منتصف البطن (Coning) أو ارتفاع أسفل الظهر عن الأرض"
        ],
        breathing: "زفير مستمر طوال مد الساق للأمام، وشهيق عند سحبها للخلف.",
        alternatives: ["ex_cs_pelvic_tilt", "ex_cs_bird_dog"]
    },
    {
        id: "ex_cs_bridge",
        nameAr: "جسر المؤخرة اللطيف ما بعد القيصرية",
        nameEn: "Gentle Postpartum Glute Bridge",
        muscle: "بعد الولادة القيصرية",
        secondary: ["المؤخرة", "قاع الحوض", "أسفل الظهر بدون ضغط على البطن"],
        equipment: "سجادة أرضية (بعد الأسبوع 6-8 وبموافقة الطبيب)",
        gif: buildCSectionExerciseSvg("bridge"),
        breathPattern: { inhaleSec: 3, holdSec: 2, exhaleSec: 4, labelAr: "زفير ورفع الحوض 4ث • ثبات 2ث • شهيق ونزول 3ث", labelEn: "4s Exhale Lift • 2s Hold • 3s Inhale Lower" },
        setup: "استلقِ على ظهرك مع ثني الركبتين بعرض الحوض ووضع كفي اليدين بجانبك.",
        execution: "ابدئي بزفير هادئ وتفعيل قاع الحوض وأسفل البطن، ثم ادفعي بالكعبين وارفعِي الحوض بتحكم لارتفاع مريح دون تقويس الظهر، اثبتي لثانيتين ثم انزلي ببطء.",
        mistakes: [
            "دفع البطن للأعلى وتقويس أسفل الظهر بشدة",
            "رفع الحوض بسرعة مفاجئة تشد عضلات البطن الأمامية"
        ],
        breathing: "زفير عند الرفع وعصر المؤخرة، وشهيق أثناء النزول الهادئ.",
        alternatives: ["ex_cs_pelvic_tilt", "ex_cs_cat_cow"]
    },
    {
        id: "ex_cs_cat_cow",
        nameAr: "إطالة القطة والبقرة اللطيفة للظهر والحوض",
        nameEn: "Gentle Cat-Cow Spine Mobility",
        muscle: "بعد الولادة القيصرية",
        secondary: ["مرونة العمود الفقري", "الكتفين", "تنشيط البطن بلطف"],
        equipment: "سجادة مبطنة مريحة للركبتين",
        gif: buildCSectionExerciseSvg("cat_cow"),
        breathPattern: { inhaleSec: 4, holdSec: 1, exhaleSec: 5, labelAr: "شهيق لطيف 4ث • زفير مع تقويس الظهر للأعلى 5ث", labelEn: "4s Gentle Inhale • 5s Exhale Cat Arch" },
        setup: "اجثي على اليدين والركبتين (الأيدي تحت الأكتاف والركبتان تحت الحوض) بعمود فقري مستقيم.",
        execution: "مع الشهيق، أنزلي الصدر والبطن بهدوء بسيط جداً دون شد الجرح مع النظر للأمام؛ ومع الزفير، قوّسي الظهر للأعلى بلطف مع سحب السرة للداخل وعصر قاع الحوض.",
        mistakes: [
            "التمدد المبالغ فيه للبطن للأسفل مما يشعر بشد أو عدم راحة في جرح القيصرية",
            "التحرك بسرعة بدلاً من التناغم مع التنفس"
        ],
        breathing: "شهيق هادئ عند استرخاء الظهر، وزفير عميق عند تقويس الظهر وسحب السرة للداخل.",
        alternatives: ["ex_cs_bird_dog", "ex_cs_breathing"]
    },
    {
        id: "ex_cs_bird_dog",
        nameAr: "تمرين التوازن الآمن للظهر والكور (Bird-Dog)",
        nameEn: "Gentle Bird-Dog Core Stability",
        muscle: "بعد الولادة القيصرية",
        secondary: ["عضلات الظهر العميقة", "البطن المستعرضة", "التوازن"],
        equipment: "سجادة أرضية",
        gif: buildCSectionExerciseSvg("bird_dog"),
        breathPattern: { inhaleSec: 3, holdSec: 2, exhaleSec: 4, labelAr: "زفير ومد الذراع والساق المعاكسة 4ث • ثبات 2ث • شهيق عودة 3ث", labelEn: "4s Exhale Reach • 2s Hold • 3s Return" },
        setup: "على أربع نقاط (اليدين تحت الكتفين والركبتين تحت الحوض) مع استقامة الرقبة والحوض وحفظ ثبات البطن اللطيف.",
        execution: "مع الزفير، ارفعي ذراعاً واحدة للأمام والساق المعاكسة للخلف بموازاة الأرض (أو قومي بتمديد الساق على السجادة فقط أولاً)، اثبتي ثانيتين دون ميلان الحوض، ثم عودي مع الشهيق وبدلي الاتجاه.",
        mistakes: [
            "تدوير الحوض لأعلى جهة الساق المرفوعة",
            "تقوس أسفل الظهر وتهدل البطن لأسفل"
        ],
        breathing: "زفير أثناء تمديد الذراع والساق للثبات، وشهيق عند العودة.",
        alternatives: ["ex_cs_cat_cow", "ex_cs_dead_bug"]
    },
    {
        id: "ex_cs_wall_pushup",
        nameAr: "تمرين ضغط لطيف على الحائط (آمن للقيصرية)",
        nameEn: "C-Section Safe Wall / Incline Push-Up",
        muscle: "بعد الولادة القيصرية",
        secondary: ["الصدر", "الذراعين", "الكور الخفيف بدون ضغط بطني"],
        equipment: "حائط مستوٍ (بدون أوزان)",
        gif: buildCSectionExerciseSvg("wall_pushup"),
        breathPattern: { inhaleSec: 3, holdSec: 1, exhaleSec: 3, labelAr: "شهيق 3ث عند الاقتراب للحائط • زفير 3ث عند الدفع", labelEn: "3s Inhale Lower • 3s Exhale Press" },
        setup: "قفي على بعد خطوة واحدة من الحائط وضعي كفي اليدين على الحائط بمستوى الصدر أوسع قليلاً من الكتفين مع تفعيل لطيف للبطن.",
        execution: "اقتربي بصدرك نحو الحائط ببطء مع إبقاء الكوعين قريبين بزاوية 45 درجة، ثم ادفعي مع الزفير دون حبس النفس. هذا البديل الآمن يحمي من الضغط البطني الزائد للضغط الأرضي.",
        mistakes: [
            "النزول لأرضية منخفضة في الأسابيع الأولى قبل التئام الكور",
            "كتم النفس أثناء الدفع"
        ],
        breathing: "شهيق أثناء الاقتراب من الحائط، وزفير لطيف عند الدفع مع شد السرة للداخل.",
        alternatives: ["ex_cs_band_row", "ex_cs_walking"]
    },
    {
        id: "ex_cs_band_row",
        nameAr: "سحب الظهر جالسة بحزام المقاومة (لتصحيح قوام الرضاعة)",
        nameEn: "Seated Resistance Band Posture Row",
        muscle: "بعد الولادة القيصرية",
        secondary: ["أعلى ووسط الظهر", "الكتف الخلفي", "فتح الصدر وعلاج تحدب الظهر"],
        equipment: "أستيك مقاومة خفيف (Resistance Band)",
        gif: buildCSectionExerciseSvg("band_row"),
        breathPattern: { inhaleSec: 3, holdSec: 2, exhaleSec: 4, labelAr: "زفير وسحب الحزام للخلف 4ث • ثبات 2ث • شهيق 3ث", labelEn: "4s Exhale Pull • 2s Squeeze • 3s Return" },
        setup: "اجلسي باستقامة على كرسي أو السجادة وثبتي حزام المقاومة الخفيف أمامك أو حول باطن القدمين.",
        execution: "اسحبي الحزام بيديك للخلف باتجاه الخصر مع جمع لوحي الكتفين وفتح الصدر وعلاج انحناء الكتفين الناتج عن حمل الطفل والرضاعة، ثم عودي ببطء.",
        mistakes: [
            "رفع الكتفين نحو الأذنين أثناء السحب",
            "استخدام مقاومة ثقيلة جداً تسبب إرهاق البطن"
        ],
        breathing: "زفير لطيف أثناء السحب للخلف، وشهيق عند مد الذراعين.",
        alternatives: ["ex_cs_wall_pushup", "ex_cs_cat_cow"]
    },
    {
        id: "ex_cs_walking",
        nameAr: "المشي التدريجي الهادئ لاستعادة اللياقة بعد القيصرية",
        nameEn: "Progressive Postpartum Walking",
        muscle: "بعد الولادة القيصرية",
        secondary: ["تنشيط الدورة الدموية", "منع التجلطات", "تحسين المزاج وحرق السعرات تدريجياً"],
        equipment: "حذاء رياضي مريح (مشي منزلي أو خارجي مستوٍ)",
        gif: buildCSectionExerciseSvg("walking"),
        breathPattern: { inhaleSec: 4, holdSec: 0, exhaleSec: 4, labelAr: "تنفس أنفي مريح (اختبار الكلام: تستطيعين الحديث بسهولة)", labelEn: "Steady conversational nasal breathing" },
        setup: "ابدئي بموافقة الطبيب لمدة 10-15 دقيقة على سطح مستوٍ مع فرد الظهر واسترخاء الكتفين دون حمل أوزان ثقيلة.",
        execution: "سيري بخطوات مريحة وهادئة مع تنفس عميق، وزيدي المدة تدريجياً (+5 دقائق كل أسبوع عند زوال الألم) مع التوقف فوراً عند زيادة النزيف أو ألم البطن أو الحوض.",
        mistakes: [
            "المشي بسرعة عالية أو لمسافات طويلة جداً في الأسابيع الستة الأولى",
            "دفع عربة ثقيلة صعوداً أو النزول المفرط عند وجود تعب"
        ],
        breathing: "تنفس مريح وعميق عبر الأنف بما يسمح بالتحدث بجمل كاملة بسهولة (Talk Test).",
        alternatives: ["ex_cs_breathing", "ex_cardio_cycle"]
    }
];

// استرجاع تمرين بالمعرف
function getExerciseById(id) {
    return exercisesDatabase.find(e => e.id === id) || null;
}

// استرجاع البدائل لتمرين معين
function getAlternativeExercises(exerciseId) {
    const ex = getExerciseById(exerciseId);
    if (!ex || !ex.alternatives) return [];
    return ex.alternatives.map(altId => getExerciseById(altId)).filter(Boolean);
}
