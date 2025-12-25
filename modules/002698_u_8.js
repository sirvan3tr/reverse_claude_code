async function u_8() {
    let A = xm1();
    if (!A) return !1;
    if (MsQ()) {
        if (!uZ(!0) && !q9()) {
            let B = Error(`Security: awsAuthRefresh executed before workspace trust is confirmed. If you see this message, post in ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.FEEDBACK_CHANNEL}.`);
            return OO("awsAuthRefresh invoked before trust check", B), n("tengu_awsAuthRefresh_missing_trust", {}), !1
        }
    }
    try {
        return k("Fetching AWS caller identity for AWS auth refresh command"), await Pm1(), k("Fetched AWS caller identity, skipping AWS auth refresh command"), !1
    } catch {
        return m_8(A)
    }
}

