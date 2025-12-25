var YJ0 = O(() => {
    f2A = tY0();
    JSA = {
        exec: () => null
    };
    w$ = {
        codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
        outputLinkReplace: /\\([\[\]])/g,
        indentCodeCompensation: /^(\s+)(?:```)/,
        beginningSpace: /^\s+/,
        endingHash: /#$/,
        startingSpaceChar: /^ /,
        endingSpaceChar: / $/,
        nonSpaceChar: /[^ ]/,
        newLineCharGlobal: /\n/g,
        tabCharGlobal: /\t/g,
        multipleSpaceGlobal: /\s+/g,
        blankLine: /^[ \t]*$/,
        doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
        blockquoteStart: /^ {0,3}>/,
        blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
        blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
        listReplaceTabs: /^\t+/,
        listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
        listIsTask: /^\[[ xX]\] /,
        listReplaceTask: /^\[[ xX]\] +/,
        anyLine: /\n.*\n/,
        hrefBrackets: /^<(.*)>$/,
        tableDelimiter: /[:|]/,
        tableAlignChars: /^\||\| *$/g,
        tableRowBlankLine: /\n[ \t]*$/,
        tableAlignRight: /^ *-+: *$/,
        tableAlignCenter: /^ *:-+: *$/,
        tableAlignLeft: /^ *:-+ *$/,
        startATag: /^<a /i,
        endATag: /^<\/a>/i,
        startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
        endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
        startAngleBracket: /^</,
        endAngleBracket: />$/,
        pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
        unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
        escapeTest: /[&<>"']/,
        escapeReplace: /[&<>"']/g,
        escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
        escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
        unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,
        caret: /(^|[^\[])\^/g,
        percentDecode: /%25/g,
        findPipe: /\|/g,
        splitPipe: / \|/,
        slashPipe: /\\\|/g,
        carriageReturn: /\r\n|\r/g,
        spaceLine: /^ +$/gm,
        notSpaceStart: /^\S*/,
        endingNewline: /\n$/,
        listItemRegex: (A) => new RegExp(`^( {0,3}${A})((?:[	 ][^\\n]*)?(?:\\n|$))`),
        nextBulletRegex: (A) => new RegExp(`^ {0,${Math.min(3,A-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
        hrRegex: (A) => new RegExp(`^ {0,${Math.min(3,A-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
        fencesBeginRegex: (A) => new RegExp(`^ {0,${Math.min(3,A-1)}}(?:\`\`\`|~~~)`),
        headingBeginRegex: (A) => new RegExp(`^ {0,${Math.min(3,A-1)}}#`),
        htmlBeginRegex: (A) => new RegExp(`^ {0,${Math.min(3,A-1)}}<(?:[a-z].*>|!--)`, "i")
    }, gX5 = /^(?:[ \t]*(?:\n|$))+/, uX5 = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, mX5 = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, KSA = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, dX5 = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, RY2 = /(?:[*+-]|\d{1,9}[.)])/, _Y2 = rG(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g, RY2).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).getRegex(), eY0 = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, pX5 = /^[^\n]+/, AJ0 = /(?!\s*\])(?:\\.|[^\[\]\\])+/, cX5 = rG(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", AJ0).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), lX5 = rG(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, RY2).getRegex(), QJ0 = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, iX5 = rG("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ \t]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ \t]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ \t]*)+\\n|$))", "i").replace("comment", QJ0).replace("tag", t71).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), jY2 = rG(eY0).replace("hr", KSA).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", t71).getRegex(), nX5 = rG(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", jY2).getRegex(), BJ0 = {
        blockquote: nX5,
        code: uX5,
        def: cX5,
        fences: mX5,
        heading: dX5,
        hr: KSA,
        html: iX5,
        lheading: _Y2,
        list: lX5,
        newline: gX5,
        paragraph: jY2,
        table: JSA,
        text: pX5
    }, wY2 = rG("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", KSA).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}\t)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", t71).getRegex(), aX5 = {
        ...BJ0,
        table: wY2,
        paragraph: rG(eY0).replace("hr", KSA).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", wY2).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", t71).getRegex()
    }, oX5 = {
        ...BJ0,
        html: rG(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", QJ0).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
        def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
        heading: /^(#{1,6})(.*)(?:\n+|$)/,
        fences: JSA,
        lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
        paragraph: rG(eY0).replace("hr", KSA).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", _Y2).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
    }, rX5 = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, sX5 = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, TY2 = /^( {2,}|\\)\n(?!\s*$)/, tX5 = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, e71 = /[\p{P}\p{S}]/u, GJ0 = /[\s\p{P}\p{S}]/u, PY2 = /[^\s\p{P}\p{S}]/u, eX5 = rG(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, GJ0).getRegex(), SY2 = /(?!~)[\p{P}\p{S}]/u, AI5 = /(?!~)[\s\p{P}\p{S}]/u, QI5 = /(?:[^\s\p{P}\p{S}]|~)/u, BI5 = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, xY2 = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, GI5 = rG(xY2, "u").replace(/punct/g, e71).getRegex(), ZI5 = rG(xY2, "u").replace(/punct/g, SY2).getRegex(), YI5 = rG(yY2, "gu").replace(/notPunctSpace/g, PY2).replace(/punctSpace/g, GJ0).replace(/punct/g, e71).getRegex(), JI5 = rG(yY2, "gu").replace(/notPunctSpace/g, QI5).replace(/punctSpace/g, AI5).replace(/punct/g, SY2).getRegex(), XI5 = rG("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, PY2).replace(/punctSpace/g, GJ0).replace(/punct/g, e71).getRegex(), II5 = rG(/\\(punct)/, "gu").replace(/punct/g, e71).getRegex(), WI5 = rG(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), KI5 = rG(QJ0).replace("(?:-->|$)", "-->").getRegex(), VI5 = rG("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", KI5).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), s71 = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, HI5 = rG(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label", s71).replace("href", /<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), vY2 = rG(/^!?\[(label)\]\[(ref)\]/).replace("label", s71).replace("ref", AJ0).getRegex(), kY2 = rG(/^!?\[(ref)\](?:\[\])?/).replace("ref", AJ0).getRegex(), DI5 = rG("reflink|nolink(?!\\()", "g").replace("reflink", vY2).replace("nolink", kY2).getRegex(), ZJ0 = {
        _backpedal: JSA,
        anyPunctuation: II5,
        autolink: WI5,
        blockSkip: BI5,
        br: TY2,
        code: sX5,
        del: JSA,
        emStrongLDelim: GI5,
        emStrongRDelimAst: YI5,
        emStrongRDelimUnd: XI5,
        escape: rX5,
        link: HI5,
        nolink: kY2,
        punctuation: eX5,
        reflink: vY2,
        reflinkSearch: DI5,
        tag: VI5,
        text: tX5,
        url: JSA
    }, FI5 = {
        ...ZJ0,
        link: rG(/^!?\[(label)\]\((.*?)\)/).replace("label", s71).getRegex(),
        reflink: rG(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", s71).getRegex()
    }, sY0 = {
        ...ZJ0,
        emStrongRDelimAst: JI5,
        emStrongLDelim: ZI5,
        url: rG(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
        _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
        del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
        text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
    }, EI5 = {
        ...sY0,
        br: rG(TY2).replace("{2,}", "*").getRegex(),
        text: rG(sY0.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
    }, r71 = {
        normal: BJ0,
        gfm: aX5,
        pedantic: oX5
    }, ZSA = {
        normal: ZJ0,
        gfm: sY0,
        breaks: EI5,
        pedantic: FI5
    }, zI5 = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };
    XSA = class XSA {
        options;
        block;
        constructor(A) {
            this.options = A || f2A
        }
        static passThroughHooks = new Set(["preprocess", "postprocess", "processAllTokens"]);
        preprocess(A) {
            return A
        }
        postprocess(A) {
            return A
        }
        processAllTokens(A) {
            return A
        }
        provideLexer() {
            return this.block ? q$.lex : q$.lexInline
        }
        provideParser() {
            return this.block ? aR.parse : aR.parseInline
        }
    };
    b2A = new bY2;
    QG.options = QG.setOptions = function(A) {
        return b2A.setOptions(A), QG.defaults = b2A.defaults, MY2(QG.defaults), QG
    };
    QG.getDefaults = tY0;
    QG.defaults = f2A;
    QG.use = function(...A) {
        return b2A.use(...A), QG.defaults = b2A.defaults, MY2(QG.defaults), QG
    };
    QG.walkTokens = function(A, Q) {
        return b2A.walkTokens(A, Q)
    };
    QG.parseInline = b2A.parseInline;
    QG.Parser = aR;
    QG.parser = aR.parse;
    QG.Renderer = WSA;
    QG.TextRenderer = AG1;
    QG.Lexer = q$;
    QG.lexer = q$.lex;
    QG.Tokenizer = ISA;
    QG.Hooks = XSA;
    QG.parse = QG;
    mVZ = QG.options, dVZ = QG.setOptions, pVZ = QG.use, cVZ = QG.walkTokens, lVZ = QG.parseInline, iVZ = aR.parse, nVZ = q$.lex
});
