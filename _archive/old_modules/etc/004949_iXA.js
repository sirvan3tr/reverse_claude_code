var iXA = U((av, zfB) => {
    var {
        MAX_SAFE_COMPONENT_LENGTH: _10,
        MAX_SAFE_BUILD_LENGTH: tN3,
        MAX_LENGTH: eN3
    } = mRA(), AL3 = dRA();
    av = zfB.exports = {};
    var QL3 = av.re = [],
        BL3 = av.safeRe = [],
        f2 = av.src = [],
        GL3 = av.safeSrc = [],
        h2 = av.t = {},
        ZL3 = 0,
        j10 = "[a-zA-Z0-9-]",
        YL3 = [
            ["\\s", 1],
            ["\\d", eN3],
            [j10, tN3]
        ],
        JL3 = (A) => {
            for (let [Q, B] of YL3) A = A.split(`${Q}*`).join(`${Q}{0,${B}}`).split(`${Q}+`).join(`${Q}{1,${B}}`);
            return A
        },
        G8 = (A, Q, B) => {
            let G = JL3(Q),
                Z = ZL3++;
            AL3(A, Z, Q), h2[A] = Z, f2[Z] = Q, GL3[Z] = G, QL3[Z] = new RegExp(Q, B ? "g" : void 0), BL3[Z] = new RegExp(G, B ? "g" : void 0)
        };
    G8("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    G8("NUMERICIDENTIFIERLOOSE", "\\d+");
    G8("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${j10}*`);
    G8("MAINVERSION", `(${f2[h2.NUMERICIDENTIFIER]})\\.(${f2[h2.NUMERICIDENTIFIER]})\\.(${f2[h2.NUMERICIDENTIFIER]})`);
    G8("MAINVERSIONLOOSE", `(${f2[h2.NUMERICIDENTIFIERLOOSE]})\\.(${f2[h2.NUMERICIDENTIFIERLOOSE]})\\.(${f2[h2.NUMERICIDENTIFIERLOOSE]})`);
    G8("PRERELEASEIDENTIFIER", `(?:${f2[h2.NUMERICIDENTIFIER]}|${f2[h2.NONNUMERICIDENTIFIER]})`);
    G8("PRERELEASEIDENTIFIERLOOSE", `(?:${f2[h2.NUMERICIDENTIFIERLOOSE]}|${f2[h2.NONNUMERICIDENTIFIER]})`);
    G8("PRERELEASE", `(?:-(${f2[h2.PRERELEASEIDENTIFIER]}(?:\\.${f2[h2.PRERELEASEIDENTIFIER]})*))`);
    G8("PRERELEASELOOSE", `(?:-?(${f2[h2.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${f2[h2.PRERELEASEIDENTIFIERLOOSE]})*))`);
    G8("BUILDIDENTIFIER", `${j10}+`);
    G8("BUILD", `(?:\\+(${f2[h2.BUILDIDENTIFIER]}(?:\\.${f2[h2.BUILDIDENTIFIER]})*))`);
    G8("FULLPLAIN", `v?${f2[h2.MAINVERSION]}${f2[h2.PRERELEASE]}?${f2[h2.BUILD]}?`);
    G8("FULL", `^${f2[h2.FULLPLAIN]}$`);
    G8("LOOSEPLAIN", `[v=\\s]*${f2[h2.MAINVERSIONLOOSE]}${f2[h2.PRERELEASELOOSE]}?${f2[h2.BUILD]}?`);
    G8("LOOSE", `^${f2[h2.LOOSEPLAIN]}$`);
    G8("GTLT", "((?:<|>)?=?)");
    G8("XRANGEIDENTIFIERLOOSE", `${f2[h2.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    G8("XRANGEIDENTIFIER", `${f2[h2.NUMERICIDENTIFIER]}|x|X|\\*`);
    G8("XRANGEPLAIN", `[v=\\s]*(${f2[h2.XRANGEIDENTIFIER]})(?:\\.(${f2[h2.XRANGEIDENTIFIER]})(?:\\.(${f2[h2.XRANGEIDENTIFIER]})(?:${f2[h2.PRERELEASE]})?${f2[h2.BUILD]}?)?)?`);
    G8("XRANGEPLAINLOOSE", `[v=\\s]*(${f2[h2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${f2[h2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${f2[h2.XRANGEIDENTIFIERLOOSE]})(?:${f2[h2.PRERELEASELOOSE]})?${f2[h2.BUILD]}?)?)?`);
    G8("XRANGE", `^${f2[h2.GTLT]}\\s*${f2[h2.XRANGEPLAIN]}$`);
    G8("XRANGELOOSE", `^${f2[h2.GTLT]}\\s*${f2[h2.XRANGEPLAINLOOSE]}$`);
    G8("COERCEPLAIN", `(^|[^\\d])(\\d{1,${_10}})(?:\\.(\\d{1,${_10}}))?(?:\\.(\\d{1,${_10}}))?`);
    G8("COERCE", `${f2[h2.COERCEPLAIN]}(?:$|[^\\d])`);
    G8("COERCEFULL", f2[h2.COERCEPLAIN] + `(?:${f2[h2.PRERELEASE]})?(?:${f2[h2.BUILD]})?(?:$|[^\\d])`);
    G8("COERCERTL", f2[h2.COERCE], !0);
    G8("COERCERTLFULL", f2[h2.COERCEFULL], !0);
    G8("LONETILDE", "(?:~>?)");
    G8("TILDETRIM", `(\\s*)${f2[h2.LONETILDE]}\\s+`, !0);
    av.tildeTrimReplace = "$1~";
    G8("TILDE", `^${f2[h2.LONETILDE]}${f2[h2.XRANGEPLAIN]}$`);
    G8("TILDELOOSE", `^${f2[h2.LONETILDE]}${f2[h2.XRANGEPLAINLOOSE]}$`);
    G8("LONECARET", "(?:\\^)");
    G8("CARETTRIM", `(\\s*)${f2[h2.LONECARET]}\\s+`, !0);
    av.caretTrimReplace = "$1^";
    G8("CARET", `^${f2[h2.LONECARET]}${f2[h2.XRANGEPLAIN]}$`);
    G8("CARETLOOSE", `^${f2[h2.LONECARET]}${f2[h2.XRANGEPLAINLOOSE]}$`);
    G8("COMPARATORLOOSE", `^${f2[h2.GTLT]}\\s*(${f2[h2.LOOSEPLAIN]})$|^$`);
    G8("COMPARATOR", `^${f2[h2.GTLT]}\\s*(${f2[h2.FULLPLAIN]})$|^$`);
    G8("COMPARATORTRIM", `(\\s*)${f2[h2.GTLT]}\\s*(${f2[h2.LOOSEPLAIN]}|${f2[h2.XRANGEPLAIN]})`, !0);
    av.comparatorTrimReplace = "$1$2$3";
    G8("HYPHENRANGE", `^\\s*(${f2[h2.XRANGEPLAIN]})\\s+-\\s+(${f2[h2.XRANGEPLAIN]})\\s*$`);
    G8("HYPHENRANGELOOSE", `^\\s*(${f2[h2.XRANGEPLAINLOOSE]})\\s+-\\s+(${f2[h2.XRANGEPLAINLOOSE]})\\s*$`);
    G8("STAR", "(<|>)?=?\\s*\\*");
    G8("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    G8("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$")
});
