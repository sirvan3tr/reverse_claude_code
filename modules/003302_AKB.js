var AKB = U((sXG, eWB) => {
    var st8 = sWB(),
        LYA = aEA();

    function tWB(A) {
        if (/^\d{3,4}$/.test(A)) {
            let B = /(\d{1,2})(\d{2})/.exec(A);
            return {
                major: 0,
                minor: parseInt(B[1], 10),
                patch: parseInt(B[2], 10)
            }
        }
        let Q = (A || "").split(".").map((B) => parseInt(B, 10));
        return {
            major: Q[0],
            minor: Q[1],
            patch: Q[2]
        }
    }

    function kl1(A) {
        let {
            env: Q
        } = process;
        if ("FORCE_HYPERLINK" in Q) return !(Q.FORCE_HYPERLINK.length > 0 && parseInt(Q.FORCE_HYPERLINK, 10) === 0);
        if (LYA("no-hyperlink") || LYA("no-hyperlinks") || LYA("hyperlink=false") || LYA("hyperlink=never")) return !1;
        if (LYA("hyperlink=true") || LYA("hyperlink=always")) return !0;
        if ("NETLIFY" in Q) return !0;
        if (!st8.supportsColor(A)) return !1;
        if (A && !A.isTTY) return !1;
        if (process.platform === "win32") return !1;
        if ("CI" in Q) return !1;
        if ("TEAMCITY_VERSION" in Q) return !1;
        if ("TERM_PROGRAM" in Q) {
            let B = tWB(Q.TERM_PROGRAM_VERSION);
            switch (Q.TERM_PROGRAM) {
                case "iTerm.app":
                    if (B.major === 3) return B.minor >= 1;
                    return B.major > 3;
                case "WezTerm":
                    return B.major >= 20200620;
                case "vscode":
                    return B.major > 1 || B.major === 1 && B.minor >= 72
            }
        }
        if ("VTE_VERSION" in Q) {
            if (Q.VTE_VERSION === "0.50.0") return !1;
            let B = tWB(Q.VTE_VERSION);
            return B.major > 0 || B.minor >= 50
        }
        return !1
    }
    eWB.exports = {
        supportsHyperlink: kl1,
        stdout: kl1(process.stdout),
        stderr: kl1(process.stderr)
    }
});

