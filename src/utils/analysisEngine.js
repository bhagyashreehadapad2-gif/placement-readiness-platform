/**
 * Placement Readiness Platform - Enhanced Heuristic Analysis Engine
 */

export const SKILL_CATEGORIES = {
    "coreCS": ["DSA", "Data Structures", "Algorithms", "OOP", "Object Oriented", "DBMS", "Database", "OS", "Operating Systems", "Computer Networks", "CN", "System Design"],
    "languages": ["Python", "Java", "C++", "C#", "Go", "Rust", "Ruby", "PHP", "JavaScript", "JS", "TypeScript", "TS", "Swift", "Kotlin"],
    "web": ["React", "Next.js", "Vue", "Angular", "HTML", "CSS", "Tailwind", "Sass", "Node.js", "Express", "NestJS", "Frontend", "Backend", "Fullstack"],
    "data": ["SQL", "MySQL", "PostgreSQL", "MongoDB", "NoSQL", "Redis", "Oracle", "SQLite", "Data Science", "Machine Learning", "Big Data"],
    "cloud": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Git", "GitHub", "CI/CD", "Linux", "Cloud Computing", "DevOps"],
    "testing": ["Jest", "Cypress", "Selenium", "JUnit", "Mocha", "Chai", "Manual Testing", "Automation Testing", "Unit Testing"],
    "other": ["Project Management", "Agile", "Scrum", "SDLC", "UI/UX", "API", "REST", "GraphQL", "Communication"]
};

// Skill Synonyms for better matching
const SYNONYMS = {
    "javascript": ["js", "ecmascript"],
    "typescript": ["ts"],
    "react": ["reactjs", "react.js"],
    "node.js": ["nodejs", "node"],
    "dsa": ["data structures", "algorithms"],
    "oop": ["object oriented", "oops"]
};

const ENTERPRISE_COMPANIES = [
    "amazon", "google", "microsoft", "meta", "tcs", "infosys", "wipro", "hcl", "accenture", "cognizant", "capgemini", "ibm", "oracle", "apple", "netflix"
];

/**
 * Heuristic Company Intel
 */
const getCompanyIntel = (name) => {
    const normalized = (name || "").toLowerCase().trim();
    const isEnterprise = ENTERPRISE_COMPANIES.some(c => normalized.includes(c));

    return {
        name: name || "Unknown Co.",
        size: isEnterprise ? "Enterprise (2000+)" : "Startup (<200)",
        industry: normalized.includes("amazon") || normalized.includes("flipkart") ? "E-commerce" : "Technology Services",
        hiringFocus: isEnterprise ? "Structured DSA + Core Fundamentals" : "Practical Problem Solving + Stack Depth",
        isEnterprise
    };
};

/**
 * Standardized JD Analysis
 */
export const analyzeJD = (company, role, jdText) => {
    const normalizedJD = (jdText || "").toLowerCase();
    const extractedSkills = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: []
    };

    let totalMatchWeight = 0;
    const weights = { "coreCS": 10, "languages": 9, "web": 8, "data": 7, "cloud": 6, "testing": 5, "other": 4 };

    // Helper for exact word boundary match
    const hasExactMatch = (text, word) => {
        let idx = text.indexOf(word);
        while (idx !== -1) {
            const before = idx === 0 ? ' ' : text[idx - 1];
            const after = idx + word.length === text.length ? ' ' : text[idx + word.length];
            const isAlphaNum = /[a-z0-9]/i;
            if (!isAlphaNum.test(before) && !isAlphaNum.test(after)) {
                return true;
            }
            idx = text.indexOf(word, idx + 1);
        }
        return false;
    };

    // 1. Skill Extraction
    Object.entries(SKILL_CATEGORIES).forEach(([category, skills]) => {
        const matched = skills.filter(skill => {
            const lowSkill = skill.toLowerCase();
            if (hasExactMatch(normalizedJD, lowSkill)) return true;

            const syns = SYNONYMS[lowSkill] || [];
            return syns.some(s => hasExactMatch(normalizedJD, s));
        });

        if (matched.length > 0) {
            extractedSkills[category] = matched;
            totalMatchWeight += (weights[category] || 4);
        }
    });

    const skillAll = Object.values(extractedSkills).flat();
    const hasSkills = skillAll.length > 0;

    // 2. Default Behavior for No Skills
    if (!hasSkills) {
        extractedSkills.other = ["Communication", "Problem solving", "Basic coding", "Projects"];
    }

    const intel = getCompanyIntel(company);

    // 3. Base Score Calculation
    let score = 35; // Standard base
    score += Math.min(totalMatchWeight * 1.5, 35); // Max 35 from skill diversity
    if (company && company.trim()) score += 10;
    if (role && role.trim()) score += 10;
    if (jdText.length > 500) score += 10;
    const baseScore = Math.round(Math.min(score, 100));

    // 4. Dynamic Round Mapping
    let roundMapping = [];
    if (intel.isEnterprise) {
        roundMapping = [
            { roundTitle: "Online Test", focusAreas: ["Quantitative Aptitude", "Logical Reasoning", "Basic Coding"], whyItMatters: "Standard screening for large-scale hiring." },
            { roundTitle: "Technical Interview", focusAreas: ["DSA In-depth", "CS Fundamentals", "SQL"], whyItMatters: "Verifies fundamental engineering knowledge." },
            { roundTitle: "Applied Technical", focusAreas: ["Project Deep Dive", "Coding / Debugging"], whyItMatters: "Evaluates ability to apply knowledge to real scenarios." },
            { roundTitle: "HR & Behavioral", focusAreas: ["Culture Fit", "Conflict Resolution", "Communication"], whyItMatters: "Assesses alignment with company culture." }
        ];
    } else {
        roundMapping = [
            { roundTitle: "Practical Coding", focusAreas: ["Build a Feature", "Code Quality"], whyItMatters: "High focus on immediate hands-on coding impact." },
            { roundTitle: "System & Stack Discussion", focusAreas: ["Tech Stack Depth", "Architectural Decisions"], whyItMatters: "Evaluates depth in specific technologies." },
            { roundTitle: "Culture Fit & Founder Round", focusAreas: ["Vision Alignment", "Start-up Mentality"], whyItMatters: "Prioritizes personal alignment with the small team." }
        ];
    }

    // 5. Checklist Generation
    const checklist = roundMapping.map(r => ({
        roundTitle: r.roundTitle,
        items: r.focusAreas
    }));

    // 6. 7-Day Plan (Standardized)
    const plan7Days = [
        { day: "Day 1-2", focus: "Fundamentals", tasks: ["Review Core Projects", "Brush up Core Concepts", "Prepare Intro"] },
        { day: "Day 3-4", focus: "Technical", tasks: ["Solve Problem Sets", "Technical Deep Dive", "Mock Technical Round"] },
        { day: "Day 5", focus: "Specifics", tasks: ["Company Research", "Resume Tailoring", "Gap Revision"] },
        { day: "Day 6-7", focus: "Soft Skills", tasks: ["HR Prep", "Cheat-sheet Finalization", "Dress Rehearsal"] }
    ];

    // 7. Questions Generation
    const questionsSet = new Set();
    const allMatched = Object.values(extractedSkills).flat().map(s => s.toLowerCase());

    const questionPatterns = {
        'react': "Explain the Virtual DOM and how React reconciliation works.",
        'javascript': "What is a closure in JavaScript? Provide an example.",
        'js': "What is a closure in JavaScript? Provide an example.",
        'sql': "Explain ACID properties in a database.",
        'dsa': "How would you determine if a linked list has a cycle?",
        'node.js': "How does Node.js handle non-blocking I/O?",
        'python': "How is memory managed in Python?",
        'java': "Explain the Java Virtual Machine (JVM) architecture."
    };

    allMatched.forEach(skill => {
        if (questionPatterns[skill]) questionsSet.add(questionPatterns[skill]);
    });

    const fallbacks = [
        "What was the most difficult bug you ever fixed?",
        "How do you stay updated with the latest technology?",
        "Explain the difference between SQL and NoSQL databases.",
        "What is your preferred development environment and why?",
        "How do you handle conflict in a team setting?",
        "Explain a technical concept to a non-technical person.",
        "What are your strategies for debugging code?"
    ];

    const finalQuestions = Array.from(questionsSet);
    let fallbackIndex = 0;
    while (finalQuestions.length < 10 && fallbackIndex < fallbacks.length * 2) {
        const q = fallbacks[fallbackIndex % fallbacks.length];
        if (!finalQuestions.includes(q)) finalQuestions.push(q);
        fallbackIndex++;
    }

    const nowIso = new Date().toISOString();

    // Enforce Strict Schema Output
    return {
        id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11),
        createdAt: nowIso,
        company: company || "",
        role: role || "",
        jdText: jdText || "",
        extractedSkills,
        roundMapping,
        checklist,
        plan7Days,
        questions: finalQuestions.slice(0, 10),
        baseScore,
        skillConfidenceMap: {},
        finalScore: baseScore,
        updatedAt: nowIso,
        companyIntel: intel,
        engineStatus: "Standardized Engine"
    };
};

/**
 * API Fetch Handler
 */
export const fetchAnalysis = async (company, role, jdText) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(analyzeJD(company, role, jdText));
        }, 800);
    });
};

export const saveToHistory = (entry) => {
    if (!entry) return;
    const history = getHistory();
    history.unshift(entry);
    localStorage.setItem('placement_readiness_history', JSON.stringify(history));
};

export const updateHistoryEntry = (id, updates) => {
    const history = getHistory();
    const index = history.findIndex(e => e.id === id);
    if (index !== -1) {
        history[index] = { ...history[index], ...updates, updatedAt: new Date().toISOString() };
        localStorage.setItem('placement_readiness_history', JSON.stringify(history));
        return history[index];
    }
    return null;
};

export const getHistory = () => {
    try {
        const raw = localStorage.getItem('placement_readiness_history');
        const parsed = JSON.parse(raw || '[]');

        // Strict robustness filtering - ensure entry has id, createdAt, and jdText to be valid
        const validEntries = [];
        let corruptCount = 0;

        for (const entry of parsed) {
            if (entry && typeof entry === 'object' && entry.id && entry.createdAt && typeof entry.jdText === 'string') {
                validEntries.push(entry);
            } else {
                corruptCount++;
            }
        }

        if (corruptCount > 0) {
            // signal to UI that corruption was scrubbed
            sessionStorage.setItem('placement_readiness_corrupt_warning', 'true');
            localStorage.setItem('placement_readiness_history', JSON.stringify(validEntries)); // clean it
        }

        return validEntries;
    } catch (e) {
        console.error("History corrupted:", e);
        sessionStorage.setItem('placement_readiness_corrupt_warning', 'true');
        localStorage.removeItem('placement_readiness_history'); // flush unparsable block
        return [];
    }
};

export const getEntryById = (id) => {
    const history = getHistory();
    return history.find(e => e.id === id);
};
