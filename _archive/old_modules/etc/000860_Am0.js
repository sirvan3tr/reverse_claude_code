var Am0 = U((QR7, eu0) => {
    var lm9 = LA("os"),
        tu0 = LA("tty"),
        _O = aEA(),
        {
            env: CH
        } = process,
        cgA;
    if (_O("no-color") || _O("no-colors") || _O("color=false") || _O("color=never")) cgA = 0;
    else if (_O("color") || _O("colors") || _O("color=true") || _O("color=always")) cgA = 1;

    function im9() {
        if ("FORCE_COLOR" in CH) {
            if (CH.FORCE_COLOR === "true") return 1;
            if (CH.FORCE_COLOR === "false") return 0;
            return CH.FORCE_COLOR.length === 0 ? 1 : Math.min(Number.parseInt(CH.FORCE_COLOR, 10), 3)
        }
    }

    function nm9(A) {
        if (A === 0) return !1;
        return {
            level: A,
            hasBasic: !0,
            has256: A >= 2,
            has16m: A >= 3
        }
    }

    function am9(A, {
        streamIsTTY: Q,
        sniffFlags: B = !0
    } = {}) {
        let G = im9();
        if (G !== void 0) cgA = G;
        let Z = B ? cgA : G;
        if (Z === 0) return 0;
        if (B) {
            if (_O("color=16m") || _O("color=full") || _O("color=truecolor")) return 3;
            if (_O("color=256")) return 2
        }
        if (A && !Q && Z === void 0) return 0;
        let Y = Z || 0;
        if (CH.TERM === "dumb") return Y;
        if (process.platform === "win32") {
            let J = lm9.release().split(".");
            if (Number(J[0]) >= 10 && Number(J[2]) >= 10586) return Number(J[2]) >= 14931 ? 3 : 2;
            return 1
        }
        if ("CI" in CH) {
            if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE", "DRONE"].some((J) => (J in CH)) || CH.CI_NAME === "codeship") return 1;
            return Y
        }
        if ("TEAMCITY_VERSION" in CH) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(CH.TEAMCITY_VERSION) ? 1 : 0;
        if (CH.COLORTERM === "truecolor") return 3;
        if ("TERM_PROGRAM" in CH) {
            let J = Number.parseInt((CH.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
            switch (CH.TERM_PROGRAM) {
                case "iTerm.app":
                    return J >= 3 ? 3 : 2;
                case "Apple_Terminal":
                    return 2
            }
        }
        if (/-256(color)?$/i.test(CH.TERM)) return 2;
        if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(CH.TERM)) return 1;
        if ("COLORTERM" in CH) return 1;
        return Y
    }

    function tC1(A, Q = {}) {
        let B = am9(A, {
            streamIsTTY: A && A.isTTY,
            ...Q
        });
        return nm9(B)
    }
    eu0.exports = {
        supportsColor: tC1,
        stdout: tC1({
            isTTY: tu0.isatty(1)
        }),
        stderr: tC1({
            isTTY: tu0.isatty(2)
        })
    }
});
