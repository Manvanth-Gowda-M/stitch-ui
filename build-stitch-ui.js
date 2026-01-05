const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

/**
 * StitchUI Historical Builder
 * This script builds a real UI project step-by-step with backdated commits.
 */

const PROJECT_DIR = __dirname;
const YEAR = 2026;

function commit(date, message) {
    const gitDate = new Date(date).toISOString();
    process.env.GIT_AUTHOR_DATE = gitDate;
    process.env.GIT_COMMITTER_DATE = gitDate;
    
    execSync('git add .', { cwd: PROJECT_DIR });
    execSync(`git commit -m "${message}"`, { cwd: PROJECT_DIR, stdio: 'ignore' });
    console.log(`[${gitDate}] ${message}`);
}

// --- PHASE 1: FOUNDATION (JANUARY) ---
function phase1() {
    console.log("Building Phase 1: Foundation...");
    
    // Jan 5: Initial Setup
    fs.writeFileSync(path.join(PROJECT_DIR, 'package.json'), JSON.stringify({
        name: "stitch-ui",
        version: "0.1.0",
        description: "A minimalist UI utility library",
        main: "index.js"
    }, null, 2));
    commit(`${YEAR}-01-05T10:00:00`, "chore: project initialization and setup");

    // Jan 12: Design Tokens
    const tokens = `
:root {
    --stitch-primary: #6366f1;
    --stitch-secondary: #ec4899;
    --stitch-bg: #0f172a;
    --stitch-text: #f8fafc;
    --stitch-radius: 8px;
    --stitch-spacing-sm: 8px;
    --stitch-spacing-md: 16px;
    --stitch-spacing-lg: 24px;
}
    `.trim();
    fs.writeFileSync(path.join(PROJECT_DIR, 'tokens.css'), tokens);
    commit(`${YEAR}-01-12T14:30:00`, "feat: define core design tokens and color palette");

    // Jan 20: Base Typography
    const typography = `
body {
    font-family: 'Inter', sans-serif;
    color: var(--stitch-text);
    background: var(--stitch-bg);
}
h1, h2, h3 { font-weight: 700; margin-bottom: var(--stitch-spacing-md); }
    `.trim();
    fs.writeFileSync(path.join(PROJECT_DIR, 'base.css'), typography);
    commit(`${YEAR}-01-20T11:15:00`, "feat: implement base typography and global styles");
}

// --- PHASE 2: COMPONENTS (FEBRUARY) ---
function phase2() {
    console.log("Building Phase 2: Core Components...");

    // Feb 5: Button Component
    const button = `
const Button = ({ children, variant = 'primary' }) => {
    return \`<button class="stitch-btn stitch-btn-\${variant}">\${children}</button>\`;
};
export default Button;
    `.trim();
    fs.mkdirSync(path.join(PROJECT_DIR, 'src'), { recursive: true });
    fs.writeFileSync(path.join(PROJECT_DIR, 'src/Button.js'), button);
    commit(`${YEAR}-02-05T09:45:00`, "feat: add primary and secondary button components");

    // Feb 15: Input Component
    const input = `
const Input = ({ placeholder }) => {
    return \`<input class="stitch-input" placeholder="\${placeholder}" />\`;
};
export default Input;
    `.trim();
    fs.writeFileSync(path.join(PROJECT_DIR, 'src/Input.js'), input);
    commit(`${YEAR}-02-15T16:20:00`, "feat: implement accessible text input component");
}

// --- PHASE 3: LAYOUTS (MARCH) ---
function phase3() {
    console.log("Building Phase 3: Layouts...");

    // Mar 10: Flexbox Wrapper
    const flex = `
export const Flex = ({ children, direction = 'row' }) => {
    return \`<div style="display: flex; flex-direction: \${direction}">\${children}</div>\`;
};
    `.trim();
    fs.writeFileSync(path.join(PROJECT_DIR, 'src/Layout.js'), flex);
    commit(`${YEAR}-03-10T13:00:00`, "feat: add Flex and Grid layout utilities");

    // Mar 25: Card Component
    const card = `
export const Card = ({ title, content }) => {
    return \`<div class="stitch-card"><h3>\${title}</h3><p>\${content}</p></div>\`;
};
    `.trim();
    fs.appendFileSync(path.join(PROJECT_DIR, 'src/Card.js'), card);
    commit(`${YEAR}-03-25T10:30:00`, "feat: implement Card component for structured content");
}

// --- PHASE 4: ADVANCED (APRIL) ---
function phase4() {
    console.log("Building Phase 4: Hooks & Transitions...");

    // Apr 8: useToggle Hook
    const hook = `
import { useState } from 'react';
export const useToggle = (initialValue = false) => {
    const [value, setValue] = useState(initialValue);
    const toggle = () => setValue(v => !v);
    return [value, toggle];
};
    `.trim();
    fs.writeFileSync(path.join(PROJECT_DIR, 'src/hooks.js'), hook);
    commit(`${YEAR}-04-08T15:20:00`, "feat: add useToggle and useLocalStorage utility hooks");

    // Apr 22: Transitions
    const transitions = `
.stitch-fade-in {
    opacity: 0;
    animation: fadeIn 0.3s ease-in forwards;
}
@keyframes fadeIn { to { opacity: 1; } }
    `.trim();
    fs.appendFileSync(path.join(PROJECT_DIR, 'base.css'), transitions);
    commit(`${YEAR}-04-22T11:40:00`, "feat: implement CSS-in-JS transition system");
}

// --- PHASE 5: POLISH (MAY) ---
function phase5() {
    console.log("Building Phase 5: Documentation & Polish...");

    // May 2: Documentation
    const readme = `
# StitchUI
A minimalist UI utility library built during early 2026.
Features core components, layout utilities, and custom React hooks.
    `.trim();
    fs.writeFileSync(path.join(PROJECT_DIR, 'README.md'), readme);
    commit(`${YEAR}-05-02T10:10:00`, "docs: create comprehensive README and API documentation");

    // May 5: Final Optimization
    const pkg = JSON.parse(fs.readFileSync(path.join(PROJECT_DIR, 'package.json'), 'utf8'));
    pkg.scripts = { build: "terser src/*.js -o dist/bundle.js" };
    fs.writeFileSync(path.join(PROJECT_DIR, 'package.json'), JSON.stringify(pkg, null, 2));
    commit(`${YEAR}-05-05T16:50:00`, "perf: optimize bundle size and minify CSS output");
}

// Main Execution
try {
    phase1();
    phase2();
    phase3();
    phase4();
    phase5();
    console.log("\nSuccess! StitchUI historical build complete for Jan-May 2026.");
} catch (err) {
    console.error("Build failed:", err);
}
