var Mr0 = U((hS7, Or0) => {
    function wr0(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function x3A(A) {
        return yZ("(?=", A, ")")
    }

    function yZ(...A) {
        return A.map((B) => wr0(B)).join("")
    }

    function WC(...A) {
        return "(" + A.map((B) => wr0(B)).join("|") + ")"
    }
    var HU1 = (A) => yZ(/\b/, A, /\w$/.test(A) ? /\b/ : /\B/),
        Cr0 = ["Protocol", "Type"].map(HU1),
        IU1 = ["init", "self"].map(HU1),
        wr9 = ["Any", "Self"],
        WU1 = ["associatedtype", "async", "await", /as\?/, /as!/, "as", "break", "case", "catch", "class", "continue", "convenience", "default", "defer", "deinit", "didSet", "do", "dynamic", "else", "enum", "extension", "fallthrough", /fileprivate\(set\)/, "fileprivate", "final", "for", "func", "get", "guard", "if", "import", "indirect", "infix", /init\?/, /init!/, "inout", /internal\(set\)/, "internal", "in", "is", "lazy", "let", "mutating", "nonmutating", /open\(set\)/, "open", "operator", "optional", "override", "postfix", "precedencegroup", "prefix", /private\(set\)/, "private", "protocol", /public\(set\)/, "public", "repeat", "required", "rethrows", "return", "set", "some", "static", "struct", "subscript", "super", "switch", "throws", "throw", /try\?/, /try!/, "try", "typealias", /unowned\(safe\)/, /unowned\(unsafe\)/, "unowned", "var", "weak", "where", "while", "willSet"],
        $r0 = ["false", "nil", "true"],
        qr9 = ["assignment", "associativity", "higherThan", "left", "lowerThan", "none", "right"],
        Nr9 = ["#colorLiteral", "#column", "#dsohandle", "#else", "#elseif", "#endif", "#error", "#file", "#fileID", "#fileLiteral", "#filePath", "#function", "#if", "#imageLiteral", "#keyPath", "#line", "#selector", "#sourceLocation", "#warn_unqualified_access", "#warning"],
        Ur0 = ["abs", "all", "any", "assert", "assertionFailure", "debugPrint", "dump", "fatalError", "getVaList", "isKnownUniquelyReferenced", "max", "min", "numericCast", "pointwiseMax", "pointwiseMin", "precondition", "preconditionFailure", "print", "readLine", "repeatElement", "sequence", "stride", "swap", "swift_unboxFromSwiftValueWithType", "transcode", "type", "unsafeBitCast", "unsafeDowncast", "withExtendedLifetime", "withUnsafeMutablePointer", "withUnsafePointer", "withVaList", "withoutActuallyEscaping", "zip"],
        qr0 = WC(/[/=\-+!*%<>&|^~?]/, /[\u00A1-\u00A7]/, /[\u00A9\u00AB]/, /[\u00AC\u00AE]/, /[\u00B0\u00B1]/, /[\u00B6\u00BB\u00BF\u00D7\u00F7]/, /[\u2016-\u2017]/, /[\u2020-\u2027]/, /[\u2030-\u203E]/, /[\u2041-\u2053]/, /[\u2055-\u205E]/, /[\u2190-\u23FF]/, /[\u2500-\u2775]/, /[\u2794-\u2BFF]/, /[\u2E00-\u2E7F]/, /[\u3001-\u3003]/, /[\u3008-\u3020]/, /[\u3030]/),
        Nr0 = WC(qr0, /[\u0300-\u036F]/, /[\u1DC0-\u1DFF]/, /[\u20D0-\u20FF]/, /[\uFE00-\uFE0F]/, /[\uFE20-\uFE2F]/),
        KU1 = yZ(qr0, Nr0, "*"),
        Lr0 = WC(/[a-zA-Z_]/, /[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/, /[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/, /[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/, /[\u1E00-\u1FFF]/, /[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/, /[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/, /[\u2C00-\u2DFF\u2E80-\u2FFF]/, /[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/, /[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/, /[\uFE47-\uFEFE\uFF00-\uFFFD]/),
        MuA = WC(Lr0, /\d/, /[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/),
        of = yZ(Lr0, MuA, "*"),
        VU1 = yZ(/[A-Z]/, MuA, "*"),
        Lr9 = ["autoclosure", yZ(/convention\(/, WC("swift", "block", "c"), /\)/), "discardableResult", "dynamicCallable", "dynamicMemberLookup", "escaping", "frozen", "GKInspectable", "IBAction", "IBDesignable", "IBInspectable", "IBOutlet", "IBSegueAction", "inlinable", "main", "nonobjc", "NSApplicationMain", "NSCopying", "NSManaged", yZ(/objc\(/, of, /\)/), "objc", "objcMembers", "propertyWrapper", "requires_stored_property_inits", "testable", "UIApplicationMain", "unknown", "usableFromInline"],
        Or9 = ["iOS", "iOSApplicationExtension", "macOS", "macOSApplicationExtension", "macCatalyst", "macCatalystApplicationExtension", "watchOS", "watchOSApplicationExtension", "tvOS", "tvOSApplicationExtension", "swift"];

    function Mr9(A) {
        let Q = {
                match: /\s+/,
                relevance: 0
            },
            B = A.COMMENT("/\\*", "\\*/", {
                contains: ["self"]
            }),
            G = [A.C_LINE_COMMENT_MODE, B],
            Z = {
                className: "keyword",
                begin: yZ(/\./, x3A(WC(...Cr0, ...IU1))),
                end: WC(...Cr0, ...IU1),
                excludeBegin: !0
            },
            Y = {
                match: yZ(/\./, WC(...WU1)),
                relevance: 0
            },
            J = WU1.filter((WA) => typeof WA === "string").concat(["_|0"]),
            X = WU1.filter((WA) => typeof WA !== "string").concat(wr9).map(HU1),
            I = {
                variants: [{
                    className: "keyword",
                    match: WC(...X, ...IU1)
                }]
            },
            W = {
                $pattern: WC(/\b\w+/, /#\w+/),
                keyword: J.concat(Nr9),
                literal: $r0
            },
            K = [Z, Y, I],
            V = {
                match: yZ(/\./, WC(...Ur0)),
                relevance: 0
            },
            H = {
                className: "built_in",
                match: yZ(/\b/, WC(...Ur0), /(?=\()/)
            },
            D = [V, H],
            F = {
                match: /->/,
                relevance: 0
            },
            E = {
                className: "operator",
                relevance: 0,
                variants: [{
                    match: KU1
                }, {
                    match: `\\.(\\.|${Nr0})+`
                }]
            },
            z = [F, E],
            $ = "([0-9]_*)+",
            L = "([0-9a-fA-F]_*)+",
            N = {
                className: "number",
                relevance: 0,
                variants: [{
                    match: "\\b(([0-9]_*)+)(\\.(([0-9]_*)+))?([eE][+-]?(([0-9]_*)+))?\\b"
                }, {
                    match: "\\b0x(([0-9a-fA-F]_*)+)(\\.(([0-9a-fA-F]_*)+))?([pP][+-]?(([0-9]_*)+))?\\b"
                }, {
                    match: /\b0o([0-7]_*)+\b/
                }, {
                    match: /\b0b([01]_*)+\b/
                }]
            },
            M = (WA = "") => ({
                className: "subst",
                variants: [{
                    match: yZ(/\\/, WA, /[0\\tnr"']/)
                }, {
                    match: yZ(/\\/, WA, /u\{[0-9a-fA-F]{1,8}\}/)
                }]
            }),
            R = (WA = "") => ({
                className: "subst",
                match: yZ(/\\/, WA, /[\t ]*(?:[\r\n]|\r\n)/)
            }),
            j = (WA = "") => ({
                className: "subst",
                label: "interpol",
                begin: yZ(/\\/, WA, /\(/),
                end: /\)/
            }),
            P = (WA = "") => ({
                begin: yZ(WA, /"""/),
                end: yZ(/"""/, WA),
                contains: [M(WA), R(WA), j(WA)]
            }),
            b = (WA = "") => ({
                begin: yZ(WA, /"/),
                end: yZ(/"/, WA),
                contains: [M(WA), j(WA)]
            }),
            S = {
                className: "string",
                variants: [P(), P("#"), P("##"), P("###"), b(), b("#"), b("##"), b("###")]
            },
            u = {
                match: yZ(/`/, of, /`/)
            },
            g = {
                className: "variable",
                match: /\$\d+/
            },
            s = {
                className: "variable",
                match: `\\$${MuA}+`
            },
            c = [u, g, s],
            v = {
                match: /(@|#)available/,
                className: "keyword",
                starts: {
                    contains: [{
                        begin: /\(/,
                        end: /\)/,
                        keywords: Or9,
                        contains: [...z, N, S]
                    }]
                }
            },
            d = {
                className: "keyword",
                match: yZ(/@/, WC(...Lr9))
            },
            e = {
                className: "meta",
                match: yZ(/@/, of)
            },
            QA = [v, d, e],
            TA = {
                match: x3A(/\b[A-Z]/),
                relevance: 0,
                contains: [{
                    className: "type",
                    match: yZ(/(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/, MuA, "+")
                }, {
                    className: "type",
                    match: VU1,
                    relevance: 0
                }, {
                    match: /[?!]+/,
                    relevance: 0
                }, {
                    match: /\.\.\./,
                    relevance: 0
                }, {
                    match: yZ(/\s+&\s+/, x3A(VU1)),
                    relevance: 0
                }]
            },
            wA = {
                begin: /</,
                end: />/,
                keywords: W,
                contains: [...G, ...K, ...QA, F, TA]
            };
        TA.contains.push(wA);
        let zA = {
                match: yZ(of, /\s*:/),
                keywords: "_|0",
                relevance: 0
            },
            SA = {
                begin: /\(/,
                end: /\)/,
                relevance: 0,
                keywords: W,
                contains: ["self", zA, ...G, ...K, ...D, ...z, N, S, ...c, ...QA, TA]
            },
            _A = {
                beginKeywords: "func",
                contains: [{
                    className: "title",
                    match: WC(u.match, of, KU1),
                    endsParent: !0,
                    relevance: 0
                }, Q]
            },
            YA = {
                begin: /</,
                end: />/,
                contains: [...G, TA]
            },
            RA = {
                begin: WC(x3A(yZ(of, /\s*:/)), x3A(yZ(of, /\s+/, of, /\s*:/))),
                end: /:/,
                relevance: 0,
                contains: [{
                    className: "keyword",
                    match: /\b_\b/
                }, {
                    className: "params",
                    match: of
                }]
            },
            EA = {
                begin: /\(/,
                end: /\)/,
                keywords: W,
                contains: [RA, ...G, ...K, ...z, N, S, ...QA, TA, SA],
                endsParent: !0,
                illegal: /["']/
            },
            xA = {
                className: "function",
                match: x3A(/\bfunc\b/),
                contains: [_A, YA, EA, Q],
                illegal: [/\[/, /%/]
            },
            DA = {
                className: "function",
                match: /\b(subscript|init[?!]?)\s*(?=[<(])/,
                keywords: {
                    keyword: "subscript init init? init!",
                    $pattern: /\w+[?!]?/
                },
                contains: [YA, EA, Q],
                illegal: /\[|%/
            },
            mA = {
                beginKeywords: "operator",
                end: A.MATCH_NOTHING_RE,
                contains: [{
                    className: "title",
                    match: KU1,
                    endsParent: !0,
                    relevance: 0
                }]
            },
            AA = {
                beginKeywords: "precedencegroup",
                end: A.MATCH_NOTHING_RE,
                contains: [{
                    className: "title",
                    match: VU1,
                    relevance: 0
                }, {
                    begin: /{/,
                    end: /}/,
                    relevance: 0,
                    endsParent: !0,
                    keywords: [...qr9, ...$r0],
                    contains: [TA]
                }]
            };
        for (let WA of S.variants) {
            let qA = WA.contains.find((KA) => KA.label === "interpol");
            qA.keywords = W;
            let $A = [...K, ...D, ...z, N, S, ...c];
            qA.contains = [...$A, {
                begin: /\(/,
                end: /\)/,
                contains: ["self", ...$A]
            }]
        }
        return {
            name: "Swift",
            keywords: W,
            contains: [...G, xA, DA, {
                className: "class",
                beginKeywords: "struct protocol class extension enum",
                end: "\\{",
                excludeEnd: !0,
                keywords: W,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: /[A-Za-z$_][\u00C0-\u02B80-9A-Za-z$_]*/
                }), ...K]
            }, mA, AA, {
                beginKeywords: "import",
                end: /$/,
                contains: [...G],
                relevance: 0
            }, ...K, ...D, ...z, N, S, ...c, ...QA, TA, SA]
        }
    }
    Or0.exports = Mr9
});
