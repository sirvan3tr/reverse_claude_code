var QZ2 = U((OIZ, AZ2) => {
    var UJ5 = LA("os"),
        eG2 = LA("tty"),
        lR = aEA(),
        {
            env: ZD
        } = process,
        Oo;
    if (lR("no-color") || lR("no-colors") || lR("color=false") || lR("color=never")) Oo = 0;
    else if (lR("color") || lR("colors") || lR("color=true") || lR("color=always")) Oo = 1;
    if ("FORCE_COLOR" in ZD)
        if (ZD.FORCE_COLOR === "true") Oo = 1;
        else if (ZD.FORCE_COLOR === "false") Oo = 0;
    else Oo = ZD.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(ZD.FORCE_COLOR, 10), 3);

    function wY0(A) {
        if (A === 0) return !1;
        return {
            level: A,
            hasBasic: !0,
            has256: A >= 2,
            has16m: A >= 3
        }
    }

    function qY0(A, Q) {
        if (Oo === 0) return 0;
        if (lR("color=16m") || lR("color=full") || lR("color=truecolor")) return 3;
        if (lR("color=256")) return 2;
        if (A && !Q && Oo === void 0) return 0;
        let B = Oo || 0;
        if (ZD.TERM === "dumb") return B;
        if (process.platform === "win32") {
            let G = UJ5.release().split(".");
            if (Number(G[0]) >= 10 && Number(G[2]) >= 10586) return Number(G[2]) >= 14931 ? 3 : 2;
            return 1
        }
        if ("CI" in ZD) {
            if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((G) => (G in ZD)) || ZD.CI_NAME === "codeship") return 1;
            return B
        }
        if ("TEAMCITY_VERSION" in ZD) return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(ZD.TEAMCITY_VERSION) ? 1 : 0;
        if (ZD.COLORTERM === "truecolor") return 3;
        if ("TERM_PROGRAM" in ZD) {
            let G = parseInt((ZD.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
            switch (ZD.TERM_PROGRAM) {
                case "iTerm.app":
                    return G >= 3 ? 3 : 2;
                case "Apple_Terminal":
                    return 2
            }
        }
        if (/-256(color)?$/i.test(ZD.TERM)) return 2;
        if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(ZD.TERM)) return 1;
        if ("COLORTERM" in ZD) return 1;
        return B
    }

    function wJ5(A) {
        let Q = qY0(A, A && A.isTTY);
        return wY0(Q)
    }
    AZ2.exports = {
        supportsColor: wJ5,
        stdout: wY0(qY0(!0, eG2.isatty(1))),
        stderr: wY0(qY0(!0, eG2.isatty(2)))
    }
});
