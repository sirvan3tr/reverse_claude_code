var bZA = U((ey, gsQ) => {
    var {
        MAX_SAFE_COMPONENT_LENGTH: km1,
        MAX_SAFE_BUILD_LENGTH: s_8,
        MAX_LENGTH: t_8
    } = fqA(), e_8 = hqA();
    ey = gsQ.exports = {};
    var Aj8 = ey.re = [],
        Qj8 = ey.safeRe = [],
        y2 = ey.src = [],
        Bj8 = ey.safeSrc = [],
        v2 = ey.t = {},
        Gj8 = 0,
        bm1 = "[a-zA-Z0-9-]",
        Zj8 = [
            ["\\s", 1],
            ["\\d", t_8],
            [bm1, s_8]
        ],
        Yj8 = (A) => {
            for (let [Q, B] of Zj8) A = A.split(`${Q}*`).join(`${Q}{0,${B}}`).split(`${Q}+`).join(`${Q}{1,${B}}`);
            return A
        },
        e6 = (A, Q, B) => {
            let G = Yj8(Q),
                Z = Gj8++;
            e_8(A, Z, Q), v2[A] = Z, y2[Z] = Q, Bj8[Z] = G, Aj8[Z] = new RegExp(Q, B ? "g" : void 0), Qj8[Z] = new RegExp(G, B ? "g" : void 0)
        };
    e6("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    e6("NUMERICIDENTIFIERLOOSE", "\\d+");
    e6("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${bm1}*`);
    e6("MAINVERSION", `(${y2[v2.NUMERICIDENTIFIER]})\\.(${y2[v2.NUMERICIDENTIFIER]})\\.(${y2[v2.NUMERICIDENTIFIER]})`);
    e6("MAINVERSIONLOOSE", `(${y2[v2.NUMERICIDENTIFIERLOOSE]})\\.(${y2[v2.NUMERICIDENTIFIERLOOSE]})\\.(${y2[v2.NUMERICIDENTIFIERLOOSE]})`);
    e6("PRERELEASEIDENTIFIER", `(?:${y2[v2.NONNUMERICIDENTIFIER]}|${y2[v2.NUMERICIDENTIFIER]})`);
    e6("PRERELEASEIDENTIFIERLOOSE", `(?:${y2[v2.NONNUMERICIDENTIFIER]}|${y2[v2.NUMERICIDENTIFIERLOOSE]})`);
    e6("PRERELEASE", `(?:-(${y2[v2.PRERELEASEIDENTIFIER]}(?:\\.${y2[v2.PRERELEASEIDENTIFIER]})*))`);
    e6("PRERELEASELOOSE", `(?:-?(${y2[v2.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${y2[v2.PRERELEASEIDENTIFIERLOOSE]})*))`);
    e6("BUILDIDENTIFIER", `${bm1}+`);
    e6("BUILD", `(?:\\+(${y2[v2.BUILDIDENTIFIER]}(?:\\.${y2[v2.BUILDIDENTIFIER]})*))`);
    e6("FULLPLAIN", `v?${y2[v2.MAINVERSION]}${y2[v2.PRERELEASE]}?${y2[v2.BUILD]}?`);
    e6("FULL", `^${y2[v2.FULLPLAIN]}$`);
    e6("LOOSEPLAIN", `[v=\\s]*${y2[v2.MAINVERSIONLOOSE]}${y2[v2.PRERELEASELOOSE]}?${y2[v2.BUILD]}?`);
    e6("LOOSE", `^${y2[v2.LOOSEPLAIN]}$`);
    e6("GTLT", "((?:<|>)?=?)");
    e6("XRANGEIDENTIFIERLOOSE", `${y2[v2.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    e6("XRANGEIDENTIFIER", `${y2[v2.NUMERICIDENTIFIER]}|x|X|\\*`);
    e6("XRANGEPLAIN", `[v=\\s]*(${y2[v2.XRANGEIDENTIFIER]})(?:\\.(${y2[v2.XRANGEIDENTIFIER]})(?:\\.(${y2[v2.XRANGEIDENTIFIER]})(?:${y2[v2.PRERELEASE]})?${y2[v2.BUILD]}?)?)?`);
    e6("XRANGEPLAINLOOSE", `[v=\\s]*(${y2[v2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${y2[v2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${y2[v2.XRANGEIDENTIFIERLOOSE]})(?:${y2[v2.PRERELEASELOOSE]})?${y2[v2.BUILD]}?)?)?`);
    e6("XRANGE", `^${y2[v2.GTLT]}\\s*${y2[v2.XRANGEPLAIN]}$`);
    e6("XRANGELOOSE", `^${y2[v2.GTLT]}\\s*${y2[v2.XRANGEPLAINLOOSE]}$`);
    e6("COERCEPLAIN", `(^|[^\\d])(\\d{1,${km1}})(?:\\.(\\d{1,${km1}}))?(?:\\.(\\d{1,${km1}}))?`);
    e6("COERCE", `${y2[v2.COERCEPLAIN]}(?:$|[^\\d])`);
    e6("COERCEFULL", y2[v2.COERCEPLAIN] + `(?:${y2[v2.PRERELEASE]})?(?:${y2[v2.BUILD]})?(?:$|[^\\d])`);
    e6("COERCERTL", y2[v2.COERCE], !0);
    e6("COERCERTLFULL", y2[v2.COERCEFULL], !0);
    e6("LONETILDE", "(?:~>?)");
    e6("TILDETRIM", `(\\s*)${y2[v2.LONETILDE]}\\s+`, !0);
    ey.tildeTrimReplace = "$1~";
    e6("TILDE", `^${y2[v2.LONETILDE]}${y2[v2.XRANGEPLAIN]}$`);
    e6("TILDELOOSE", `^${y2[v2.LONETILDE]}${y2[v2.XRANGEPLAINLOOSE]}$`);
    e6("LONECARET", "(?:\\^)");
    e6("CARETTRIM", `(\\s*)${y2[v2.LONECARET]}\\s+`, !0);
    ey.caretTrimReplace = "$1^";
    e6("CARET", `^${y2[v2.LONECARET]}${y2[v2.XRANGEPLAIN]}$`);
    e6("CARETLOOSE", `^${y2[v2.LONECARET]}${y2[v2.XRANGEPLAINLOOSE]}$`);
    e6("COMPARATORLOOSE", `^${y2[v2.GTLT]}\\s*(${y2[v2.LOOSEPLAIN]})$|^$`);
    e6("COMPARATOR", `^${y2[v2.GTLT]}\\s*(${y2[v2.FULLPLAIN]})$|^$`);
    e6("COMPARATORTRIM", `(\\s*)${y2[v2.GTLT]}\\s*(${y2[v2.LOOSEPLAIN]}|${y2[v2.XRANGEPLAIN]})`, !0);
    ey.comparatorTrimReplace = "$1$2$3";
    e6("HYPHENRANGE", `^\\s*(${y2[v2.XRANGEPLAIN]})\\s+-\\s+(${y2[v2.XRANGEPLAIN]})\\s*$`);
    e6("HYPHENRANGELOOSE", `^\\s*(${y2[v2.XRANGEPLAINLOOSE]})\\s+-\\s+(${y2[v2.XRANGEPLAINLOOSE]})\\s*$`);
    e6("STAR", "(<|>)?=?\\s*\\*");
    e6("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    e6("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$")
});
