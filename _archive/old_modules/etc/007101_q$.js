class q$ {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(A) {
        this.tokens = [], this.tokens.links = Object.create(null), this.options = A || f2A, this.options.tokenizer = this.options.tokenizer || new ISA, this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
            inLink: !1,
            inRawBlock: !1,
            top: !0
        };
        let Q = {
            other: w$,
            block: r71.normal,
            inline: ZSA.normal
        };
        if (this.options.pedantic) Q.block = r71.pedantic, Q.inline = ZSA.pedantic;
        else if (this.options.gfm)
            if (Q.block = r71.gfm, this.options.breaks) Q.inline = ZSA.breaks;
            else Q.inline = ZSA.gfm;
        this.tokenizer.rules = Q
    }
    static get rules() {
        return {
            block: r71,
            inline: ZSA
        }
    }
    static lex(A, Q) {
        return new q$(Q).lex(A)
    }
    static lexInline(A, Q) {
        return new q$(Q).inlineTokens(A)
    }
    lex(A) {
        A = A.replace(w$.carriageReturn, `
`), this.blockTokens(A, this.tokens);
        for (let Q = 0; Q < this.inlineQueue.length; Q++) {
            let B = this.inlineQueue[Q];
            this.inlineTokens(B.src, B.tokens)
        }
        return this.inlineQueue = [], this.tokens
    }
    blockTokens(A, Q = [], B = !1) {
        if (this.options.pedantic) A = A.replace(w$.tabCharGlobal, "    ").replace(w$.spaceLine, "");
        while (A) {
            let G;
            if (this.options.extensions?.block?.some((Y) => {
                    if (G = Y.call({
                            lexer: this
                        }, A, Q)) return A = A.substring(G.raw.length), Q.push(G), !0;
                    return !1
                })) continue;
            if (G = this.tokenizer.space(A)) {
                A = A.substring(G.raw.length);
                let Y = Q.at(-1);
                if (G.raw.length === 1 && Y !== void 0) Y.raw += `
`;
                else Q.push(G);
                continue
            }
            if (G = this.tokenizer.code(A)) {
                A = A.substring(G.raw.length);
                let Y = Q.at(-1);
                if (Y?.type === "paragraph" || Y?.type === "text") Y.raw += `
` + G.raw, Y.text += `
` + G.text, this.inlineQueue.at(-1).src = Y.text;
                else Q.push(G);
                continue
            }
            if (G = this.tokenizer.fences(A)) {
                A = A.substring(G.raw.length), Q.push(G);
                continue
            }
            if (G = this.tokenizer.heading(A)) {
                A = A.substring(G.raw.length), Q.push(G);
                continue
            }
            if (G = this.tokenizer.hr(A)) {
                A = A.substring(G.raw.length), Q.push(G);
                continue
            }
            if (G = this.tokenizer.blockquote(A)) {
                A = A.substring(G.raw.length), Q.push(G);
                continue
            }
            if (G = this.tokenizer.list(A)) {
                A = A.substring(G.raw.length), Q.push(G);
                continue
            }
            if (G = this.tokenizer.html(A)) {
                A = A.substring(G.raw.length), Q.push(G);
                continue
            }
            if (G = this.tokenizer.def(A)) {
                A = A.substring(G.raw.length);
                let Y = Q.at(-1);
                if (Y?.type === "paragraph" || Y?.type === "text") Y.raw += `
` + G.raw, Y.text += `
` + G.raw, this.inlineQueue.at(-1).src = Y.text;
                else if (!this.tokens.links[G.tag]) this.tokens.links[G.tag] = {
                    href: G.href,
                    title: G.title
                };
                continue
            }
            if (G = this.tokenizer.table(A)) {
                A = A.substring(G.raw.length), Q.push(G);
                continue
            }
            if (G = this.tokenizer.lheading(A)) {
                A = A.substring(G.raw.length), Q.push(G);
                continue
            }
            let Z = A;
            if (this.options.extensions?.startBlock) {
                let Y = 1 / 0,
                    J = A.slice(1),
                    X;
                if (this.options.extensions.startBlock.forEach((I) => {
                        if (X = I.call({
                                lexer: this
                            }, J), typeof X === "number" && X >= 0) Y = Math.min(Y, X)
                    }), Y < 1 / 0 && Y >= 0) Z = A.substring(0, Y + 1)
            }
            if (this.state.top && (G = this.tokenizer.paragraph(Z))) {
                let Y = Q.at(-1);
                if (B && Y?.type === "paragraph") Y.raw += `
` + G.raw, Y.text += `
` + G.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = Y.text;
                else Q.push(G);
                B = Z.length !== A.length, A = A.substring(G.raw.length);
                continue
            }
            if (G = this.tokenizer.text(A)) {
                A = A.substring(G.raw.length);
                let Y = Q.at(-1);
                if (Y?.type === "text") Y.raw += `
` + G.raw, Y.text += `
` + G.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = Y.text;
                else Q.push(G);
                continue
            }
            if (A) {
                let Y = "Infinite loop on byte: " + A.charCodeAt(0);
                if (this.options.silent) {
                    console.error(Y);
                    break
                } else throw Error(Y)
            }
        }
        return this.state.top = !0, Q
    }
    inline(A, Q = []) {
        return this.inlineQueue.push({
            src: A,
            tokens: Q
        }), Q
    }
    inlineTokens(A, Q = []) {
        let B = A,
            G = null;
        if (this.tokens.links) {
            let J = Object.keys(this.tokens.links);
            if (J.length > 0) {
                while ((G = this.tokenizer.rules.inline.reflinkSearch.exec(B)) != null)
                    if (J.includes(G[0].slice(G[0].lastIndexOf("[") + 1, -1))) B = B.slice(0, G.index) + "[" + "a".repeat(G[0].length - 2) + "]" + B.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex)
            }
        }
        while ((G = this.tokenizer.rules.inline.blockSkip.exec(B)) != null) B = B.slice(0, G.index) + "[" + "a".repeat(G[0].length - 2) + "]" + B.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
        while ((G = this.tokenizer.rules.inline.anyPunctuation.exec(B)) != null) B = B.slice(0, G.index) + "++" + B.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
        let Z = !1,
            Y = "";
        while (A) {
            if (!Z) Y = "";
            Z = !1;
            let J;
            if (this.options.extensions?.inline?.some((I) => {
                    if (J = I.call({
                            lexer: this
                        }, A, Q)) return A = A.substring(J.raw.length), Q.push(J), !0;
                    return !1
                })) continue;
            if (J = this.tokenizer.escape(A)) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            if (J = this.tokenizer.tag(A)) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            if (J = this.tokenizer.link(A)) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            if (J = this.tokenizer.reflink(A, this.tokens.links)) {
                A = A.substring(J.raw.length);
                let I = Q.at(-1);
                if (J.type === "text" && I?.type === "text") I.raw += J.raw, I.text += J.text;
                else Q.push(J);
                continue
            }
            if (J = this.tokenizer.emStrong(A, B, Y)) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            if (J = this.tokenizer.codespan(A)) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            if (J = this.tokenizer.br(A)) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            if (J = this.tokenizer.del(A)) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            if (J = this.tokenizer.autolink(A)) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            if (!this.state.inLink && (J = this.tokenizer.url(A))) {
                A = A.substring(J.raw.length), Q.push(J);
                continue
            }
            let X = A;
            if (this.options.extensions?.startInline) {
                let I = 1 / 0,
                    W = A.slice(1),
                    K;
                if (this.options.extensions.startInline.forEach((V) => {
                        if (K = V.call({
                                lexer: this
                            }, W), typeof K === "number" && K >= 0) I = Math.min(I, K)
                    }), I < 1 / 0 && I >= 0) X = A.substring(0, I + 1)
            }
            if (J = this.tokenizer.inlineText(X)) {
                if (A = A.substring(J.raw.length), J.raw.slice(-1) !== "_") Y = J.raw.slice(-1);
                Z = !0;
                let I = Q.at(-1);
                if (I?.type === "text") I.raw += J.raw, I.text += J.text;
                else Q.push(J);
                continue
            }
            if (A) {
                let I = "Infinite loop on byte: " + A.charCodeAt(0);
                if (this.options.silent) {
                    console.error(I);
                    break
                } else throw Error(I)
            }
        }
        return Q
    }
}
