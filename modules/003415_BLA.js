var BLA = U((zv, RVB) => {
    var {
        MAX_SAFE_COMPONENT_LENGTH: tl1,
        MAX_SAFE_BUILD_LENGTH: qA3,
        MAX_LENGTH: NA3
    } = yeA(), LA3 = QLA();
    zv = RVB.exports = {};
    var OA3 = zv.re = [],
        MA3 = zv.safeRe = [],
        k2 = zv.src = [],
        RA3 = zv.safeSrc = [],
        b2 = zv.t = {},
        _A3 = 0,
        el1 = "[a-zA-Z0-9-]",
        jA3 = [
            ["\\s", 1],
            ["\\d", NA3],
            [el1, qA3]
        ],
        TA3 = (A) => {
            for (let [Q, B] of jA3) A = A.split(`${Q}*`).join(`${Q}{0,${B}}`).split(`${Q}+`).join(`${Q}{1,${B}}`);
            return A
        },
        A8 = (A, Q, B) => {
            let G = TA3(Q),
                Z = _A3++;
            LA3(A, Z, Q), b2[A] = Z, k2[Z] = Q, RA3[Z] = G, OA3[Z] = new RegExp(Q, B ? "g" : void 0), MA3[Z] = new RegExp(G, B ? "g" : void 0)
        };
    A8("NUMERICIDENTIFIER", "0|[1-9]\\d*");
    A8("NUMERICIDENTIFIERLOOSE", "\\d+");
    A8("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${el1}*`);
    A8("MAINVERSION", `(${k2[b2.NUMERICIDENTIFIER]})\\.(${k2[b2.NUMERICIDENTIFIER]})\\.(${k2[b2.NUMERICIDENTIFIER]})`);
    A8("MAINVERSIONLOOSE", `(${k2[b2.NUMERICIDENTIFIERLOOSE]})\\.(${k2[b2.NUMERICIDENTIFIERLOOSE]})\\.(${k2[b2.NUMERICIDENTIFIERLOOSE]})`);
    A8("PRERELEASEIDENTIFIER", `(?:${k2[b2.NUMERICIDENTIFIER]}|${k2[b2.NONNUMERICIDENTIFIER]})`);
    A8("PRERELEASEIDENTIFIERLOOSE", `(?:${k2[b2.NUMERICIDENTIFIERLOOSE]}|${k2[b2.NONNUMERICIDENTIFIER]})`);
    A8("PRERELEASE", `(?:-(${k2[b2.PRERELEASEIDENTIFIER]}(?:\\.${k2[b2.PRERELEASEIDENTIFIER]})*))`);
    A8("PRERELEASELOOSE", `(?:-?(${k2[b2.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${k2[b2.PRERELEASEIDENTIFIERLOOSE]})*))`);
    A8("BUILDIDENTIFIER", `${el1}+`);
    A8("BUILD", `(?:\\+(${k2[b2.BUILDIDENTIFIER]}(?:\\.${k2[b2.BUILDIDENTIFIER]})*))`);
    A8("FULLPLAIN", `v?${k2[b2.MAINVERSION]}${k2[b2.PRERELEASE]}?${k2[b2.BUILD]}?`);
    A8("FULL", `^${k2[b2.FULLPLAIN]}$`);
    A8("LOOSEPLAIN", `[v=\\s]*${k2[b2.MAINVERSIONLOOSE]}${k2[b2.PRERELEASELOOSE]}?${k2[b2.BUILD]}?`);
    A8("LOOSE", `^${k2[b2.LOOSEPLAIN]}$`);
    A8("GTLT", "((?:<|>)?=?)");
    A8("XRANGEIDENTIFIERLOOSE", `${k2[b2.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
    A8("XRANGEIDENTIFIER", `${k2[b2.NUMERICIDENTIFIER]}|x|X|\\*`);
    A8("XRANGEPLAIN", `[v=\\s]*(${k2[b2.XRANGEIDENTIFIER]})(?:\\.(${k2[b2.XRANGEIDENTIFIER]})(?:\\.(${k2[b2.XRANGEIDENTIFIER]})(?:${k2[b2.PRERELEASE]})?${k2[b2.BUILD]}?)?)?`);
    A8("XRANGEPLAINLOOSE", `[v=\\s]*(${k2[b2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${k2[b2.XRANGEIDENTIFIERLOOSE]})(?:\\.(${k2[b2.XRANGEIDENTIFIERLOOSE]})(?:${k2[b2.PRERELEASELOOSE]})?${k2[b2.BUILD]}?)?)?`);
    A8("XRANGE", `^${k2[b2.GTLT]}\\s*${k2[b2.XRANGEPLAIN]}$`);
    A8("XRANGELOOSE", `^${k2[b2.GTLT]}\\s*${k2[b2.XRANGEPLAINLOOSE]}$`);
    A8("COERCEPLAIN", `(^|[^\\d])(\\d{1,${tl1}})(?:\\.(\\d{1,${tl1}}))?(?:\\.(\\d{1,${tl1}}))?`);
    A8("COERCE", `${k2[b2.COERCEPLAIN]}(?:$|[^\\d])`);
    A8("COERCEFULL", k2[b2.COERCEPLAIN] + `(?:${k2[b2.PRERELEASE]})?(?:${k2[b2.BUILD]})?(?:$|[^\\d])`);
    A8("COERCERTL", k2[b2.COERCE], !0);
    A8("COERCERTLFULL", k2[b2.COERCEFULL], !0);
    A8("LONETILDE", "(?:~>?)");
    A8("TILDETRIM", `(\\s*)${k2[b2.LONETILDE]}\\s+`, !0);
    zv.tildeTrimReplace = "$1~";
    A8("TILDE", `^${k2[b2.LONETILDE]}${k2[b2.XRANGEPLAIN]}$`);
    A8("TILDELOOSE", `^${k2[b2.LONETILDE]}${k2[b2.XRANGEPLAINLOOSE]}$`);
    A8("LONECARET", "(?:\\^)");
    A8("CARETTRIM", `(\\s*)${k2[b2.LONECARET]}\\s+`, !0);
    zv.caretTrimReplace = "$1^";
    A8("CARET", `^${k2[b2.LONECARET]}${k2[b2.XRANGEPLAIN]}$`);
    A8("CARETLOOSE", `^${k2[b2.LONECARET]}${k2[b2.XRANGEPLAINLOOSE]}$`);
    A8("COMPARATORLOOSE", `^${k2[b2.GTLT]}\\s*(${k2[b2.LOOSEPLAIN]})$|^$`);
    A8("COMPARATOR", `^${k2[b2.GTLT]}\\s*(${k2[b2.FULLPLAIN]})$|^$`);
    A8("COMPARATORTRIM", `(\\s*)${k2[b2.GTLT]}\\s*(${k2[b2.LOOSEPLAIN]}|${k2[b2.XRANGEPLAIN]})`, !0);
    zv.comparatorTrimReplace = "$1$2$3";
    A8("HYPHENRANGE", `^\\s*(${k2[b2.XRANGEPLAIN]})\\s+-\\s+(${k2[b2.XRANGEPLAIN]})\\s*$`);
    A8("HYPHENRANGELOOSE", `^\\s*(${k2[b2.XRANGEPLAINLOOSE]})\\s+-\\s+(${k2[b2.XRANGEPLAINLOOSE]})\\s*$`);
    A8("STAR", "(<|>)?=?\\s*\\*");
    A8("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
    A8("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$")
});
