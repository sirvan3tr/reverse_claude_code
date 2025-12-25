var sWB = U((rXG, rWB) => {
    var ot8 = LA("os"),
        oWB = LA("tty"),
        vM = aEA(),
        {
            env: bH
        } = process,
        Pi;
    if (vM("no-color") || vM("no-colors") || vM("color=false") || vM("color=never")) Pi = 0;
    else if (vM("color") || vM("colors") || vM("color=true") || vM("color=always")) Pi = 1;
    if ("FORCE_COLOR" in bH)
        if (bH.FORCE_COLOR === "true") Pi = 1;
        else if (bH.FORCE_COLOR === "false") Pi = 0;
    else Pi = bH.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(bH.FORCE_COLOR, 10), 3);

    function yl1(A) {
        if (A === 0) return !1;
        return {
            level: A,
            hasBasic: !0,
            has256: A >= 2,
            has16m: A >= 3
        }
    }

    function vl1(A, Q) {
        if (Pi === 0) return 0;
        if (vM("color=16m") || vM("color=full") || vM("color=truecolor")) return 3;
        if (vM("color=256")) return 2;
        if (A && !Q && Pi === void 0) return 0;
        let B = Pi || 0;
        if (bH.TERM === "dumb") return B;
        if (process.platform === "win32") {
            let G = ot8.release().split(".");
            if (Number(G[0]) >= 10 && Number(G[2]) >= 10586) return Number(G[2]) >= 14931 ? 3 : 2;
            return 1
        }
        if ("CI" in bH) {
            if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((G) => (G in bH)) || bH.CI_NAME === "codeship") return 1;
            return B
        }
        if ("TEAMCITY_VERSION" in bH) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(bH.TEAMCITY_VERSION) ? 1 : 0;
        if (bH.COLORTERM === "truecolor") return 3;
        if ("TERM_PROGRAM" in bH) {
            let G = parseInt((bH.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
            switch (bH.TERM_PROGRAM) {
                case "iTerm.app":
                    return G >= 3 ? 3 : 2;
                case "Apple_Terminal":
                    return 2
            }
        }
        if (/-256(color)?$/i.test(bH.TERM)) return 2;
        if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(bH.TERM)) return 1;
        if ("COLORTERM" in bH) return 1;
        return B
    }

    function rt8(A) {
        let Q = vl1(A, A && A.isTTY);
        return yl1(Q)
    }
    rWB.exports = {
        supportsColor: rt8,
        stdout: yl1(vl1(!0, oWB.isatty(1))),
        stderr: yl1(vl1(!0, oWB.isatty(2)))
    }
});
