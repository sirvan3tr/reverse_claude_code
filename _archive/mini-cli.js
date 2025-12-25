import { createRequire as Ez9 } from "node:module";
const x9 = () => { }; // Mock x9

async function ZV7() {
    let A = process.argv.slice(2);
    if (A.length === 1 && (A[0] === "--version" || A[0] === "-v" || A[0] === "-V")) {
        console.log(`${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.0.76", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2025-12-22T23:56:12Z" }.VERSION} (Claude Code)`);
        return
    }
    console.log("Mini-CLI loaded. Use --version to see version info.");
}
ZV7();
