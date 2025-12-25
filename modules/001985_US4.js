function US4(A, {
    streamIsTTY: Q,
    sniffFlags: B = !0
} = {}) {
    let G = CS4();
    if (G !== void 0) QcA = G;
    let Z = B ? QcA : G;
    if (Z === 0) return 0;
    if (B) {
        if (gO("color=16m") || gO("color=full") || gO("color=truecolor")) return 3;
        if (gO("color=256")) return 2
    }
    if ("TF_BUILD" in ZI && "AGENT_NAME" in ZI) return 1;
    if (A && !Q && Z === void 0) return 0;
    let Y = Z || 0;
    if (ZI.TERM === "dumb") return Y;
    if (RO1.platform === "win32") {
        let J = zS4.release().split(".");
        if (Number(J[0]) >= 10 && Number(J[2]) >= 10586) return Number(J[2]) >= 14931 ? 3 : 2;
        return 1
    }
    if ("CI" in ZI) {
        if (["GITHUB_ACTIONS", "GITEA_ACTIONS", "CIRCLECI"].some((J) => (J in ZI))) return 3;
        if (["TRAVIS", "APPVEYOR", "GITLAB_CI", "BUILDKITE", "DRONE"].some((J) => (J in ZI)) || ZI.CI_NAME === "codeship") return 1;
        return Y
    }
    if ("TEAMCITY_VERSION" in ZI) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(ZI.TEAMCITY_VERSION) ? 1 : 0;
    if (ZI.COLORTERM === "truecolor") return 3;
    if (ZI.TERM === "xterm-kitty") return 3;
    if ("TERM_PROGRAM" in ZI) {
        let J = Number.parseInt((ZI.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
        switch (ZI.TERM_PROGRAM) {
            case "iTerm.app":
                return J >= 3 ? 3 : 2;
            case "Apple_Terminal":
                return 2
        }
    }
    if (/-256(color)?$/i.test(ZI.TERM)) return 2;
    if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(ZI.TERM)) return 1;
    if ("COLORTERM" in ZI) return 1;
    return Y
}

