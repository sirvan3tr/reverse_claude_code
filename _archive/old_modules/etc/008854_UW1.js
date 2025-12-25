function UW1(A, Q = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://code.claude.com/docs/en/overview",
    VERSION: "2.0.76",
    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
    BUILD_TIME: "2025-12-22T23:56:12Z"
}.VERSION) {
    let [B, G] = qp2.useState(() => wp2(Q));
    if (!A) return null;
    let Z = wp2(A);
    if (Z !== B) return G(Z), Z;
    return null
}
