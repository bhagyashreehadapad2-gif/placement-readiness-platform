import { analyzeJD } from './src/utils/analysisEngine.js';
import fs from 'fs';

let output = '';
function log(msg = '') {
    output += msg + '\n';
}

log("========================================");
log("            COMPANY INTEL TEST          ");
log("========================================");

log("\n1. Amazon Test (Dummy JD with > 200 chars)");
const amz = analyzeJD("Amazon", "SDE", "x".repeat(200));
log(`- Classifies as Enterprise? ${amz.companyIntel.isEnterprise}`);
log(`- Hiring Focus: ${amz.companyIntel.hiringFocus}`);
log(`- Size: ${amz.companyIntel.size}`);

log("\n2. XyzTech Test (Real JD)");
const xyz = analyzeJD("XyzTech", "Frontend", "Building with React and Node.js");
log(`- Defaults to Startup? ${!xyz.companyIntel.isEnterprise}`);
log(`- Size: ${xyz.companyIntel.size}`);
log(`- Hiring Focus: ${xyz.companyIntel.hiringFocus}`);

log("\n3. Empty Company Test");
const empty = analyzeJD("", "Backend", "Node.js, MongoDB database");
log(`- Skips intel gracefully without crash? ${empty ? "Yes" : "No"}`);
log(`- Default Name: ${empty.companyIntel.name}`);
log(`- Default Size: ${empty.companyIntel.size}`);

log("\n========================================");
log("             ROUND MAPPING TEST         ");
log("========================================");

log("\nCase 1: Infosys (JD: DSA, OOP, SQL)");
const inf = analyzeJD("Infosys", "Developer", "DSA, OOP, SQL");
log(`- Round Flow: ${inf.roundMapping.map(r => r.roundTitle).join(" -> ")}`);

log("\nCase 2: StartupX (JD: React, Node.js)");
const stx = analyzeJD("StartupX", "Fullstack", "React, Node.js");
log(`- Round Flow: ${stx.roundMapping.map(r => r.roundTitle).join(" -> ")}`);

log("\n========================================");
log("                TIMELINE UI             ");
log("========================================");
log("\nInfosys Rounds 'Why It Matters' verification:");
inf.roundMapping.forEach((r, i) => {
    log(`Round ${i + 1}: ${r.roundTitle}`);
    log(`  Why it matters: "${r.whyItMatters}"`);
});

log("\n========================================");
log("                PERSISTENCE             ");
log("========================================");
log("Company Intel saved in payload:");
log(JSON.stringify(inf.companyIntel, null, 2));

log("\nTest Completed successfully!");

fs.writeFileSync('test_output.txt', output, 'utf8');
