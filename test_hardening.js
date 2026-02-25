import { analyzeJD, getHistory } from './src/utils/analysisEngine.js';
import fs from 'fs';

let output = '';
function log(msg = '') { output += msg + '\n'; }

log("========================================");
log("       PLATFORM HARDENING TESTS         ");
log("========================================");

// --- Test 1: Empty Extraction Default Fallback ---
log("\n1. Default Strategy Test (0 Tech Skills)");
const emptyJD = analyzeJD("Startup Co", "Generic Role", "We are looking for a reliable person who can communicate well and help our team grow.");
log(`- 'other' Skills Auto-populated?: ${emptyJD.extractedSkills.other.length > 0}`);
log(`- Matched Default Skills: ${emptyJD.extractedSkills.other.join(', ')}`);

// --- Test 2: Schema Output Compliance ---
log("\n2. Strict Schema Compliance (No Missing Data)");
const schemaCheck = analyzeJD("TestCorp", "TestRole", "Testing string");
const expectedKeys = [
    'id', 'createdAt', 'company', 'role', 'jdText',
    'extractedSkills', 'roundMapping', 'checklist',
    'plan7Days', 'questions', 'baseScore',
    'skillConfidenceMap', 'finalScore', 'updatedAt', 'companyIntel'
];
const hasAllKeys = expectedKeys.every(k => Object.hasOwn(schemaCheck, k));
log(`- Contains strictly requested schema fields?: ${hasAllKeys}`);
log(`- Pre-defined 'other' category present?: ${Array.isArray(schemaCheck.extractedSkills.other)}`);
log(`- Stable createdAt + updatedAt present?: ${typeof schemaCheck.updatedAt === 'string'}`);
log(`- Final Score === Base Score initially?: ${schemaCheck.baseScore === schemaCheck.finalScore}`);

// --- Test 3: History Robustness ---
log("\n3. Corrupt History Recovery Test");

// Inject fake corrupted block
const mockCorruptStorage = [
    { id: "123", jdText: "Good entry", createdAt: new Date().toISOString() },
    { brokenKey: "bad data missing ID" }, // Corrupt
    { id: "456", text: "this one misses jdText structure", createdAt: new Date().toISOString() }, // Corrupt
    { id: "789", jdText: "Another good entry", createdAt: new Date().toISOString() }
];

// Mock Local Storage strictly for test
global.localStorage = {
    getItem: () => JSON.stringify(mockCorruptStorage),
    setItem: (k, v) => log(`- History self-healed and saved ${JSON.parse(v).length} valid items!`),
    removeItem: () => { }
};
global.sessionStorage = {
    setItem: (k, v) => log(`- Fired '${k}' UI flag!`)
};

const recovered = getHistory();
log(`- Total valid entries parsed from 4 items: ${recovered.length}`);

log("\nTest Completed!");
fs.writeFileSync('test_hardening_output.txt', output, 'utf8');
