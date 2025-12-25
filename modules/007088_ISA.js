class ISA {
    options;
    rules;
    lexer;
    constructor(A) {
        this.options = A || f2A
    }
    space(A) {
        let Q = this.rules.block.newline.exec(A);
        if (Q && Q[0].length > 0) return {
            type: "space",
            raw: Q[0]
        }
    }
    code(A) {
        let Q = this.rules.block.code.exec(A);
        if (Q) {
            let B = Q[0].replace(this.rules.other.codeRemoveIndent, "");
            return {
                type: "code",
                raw: Q[0],
                codeBlockStyle: "indented",
                text: !this.options.pedantic ? YSA(B, `
`) : B
            }
        }
    }
    fences(A) {
        let Q = this.rules.block.fences.exec(A);
        if (Q) {
            let B = Q[0],
                G = $I5(B, Q[3] || "", this.rules);
            return {
                type: "code",
                raw: B,
                lang: Q[2] ? Q[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : Q[2],
                text: G
            }
        }
    }
    heading(A) {
        let Q = this.rules.block.heading.exec(A);
        if (Q) {
            let B = Q[2].trim();
            if (this.rules.other.endingHash.test(B)) {
                let G = YSA(B, "#");
                if (this.options.pedantic) B = G.trim();
                else if (!G || this.rules.other.endingSpaceChar.test(G)) B = G.trim()
            }
            return {
                type: "heading",
                raw: Q[0],
                depth: Q[1].length,
                text: B,
                tokens: this.lexer.inline(B)
            }
        }
    }
    hr(A) {
        let Q = this.rules.block.hr.exec(A);
        if (Q) return {
            type: "hr",
            raw: YSA(Q[0], `
`)
        }
    }
    blockquote(A) {
        let Q = this.rules.block.blockquote.exec(A);
        if (Q) {
            let B = YSA(Q[0], `
`).split(`
`),
                G = "",
                Z = "",
                Y = [];
            while (B.length > 0) {
                let J = !1,
                    X = [],
                    I;
                for (I = 0; I < B.length; I++)
                    if (this.rules.other.blockquoteStart.test(B[I])) X.push(B[I]), J = !0;
                    else if (!J) X.push(B[I]);
                else break;
                B = B.slice(I);
                let W = X.join(`
`),
                    K = W.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
                G = G ? `${G}
${W}` : W, Z = Z ? `${Z}
${K}` : K;
                let V = this.lexer.state.top;
                if (this.lexer.state.top = !0, this.lexer.blockTokens(K, Y, !0), this.lexer.state.top = V, B.length === 0) break;
                let H = Y.at(-1);
                if (H?.type === "code") break;
                else if (H?.type === "blockquote") {
                    let D = H,
                        F = D.raw + `
` + B.join(`
`),
                        E = this.blockquote(F);
                    Y[Y.length - 1] = E, G = G.substring(0, G.length - D.raw.length) + E.raw, Z = Z.substring(0, Z.length - D.text.length) + E.text;
                    break
                } else if (H?.type === "list") {
                    let D = H,
                        F = D.raw + `
` + B.join(`
`),
                        E = this.list(F);
                    Y[Y.length - 1] = E, G = G.substring(0, G.length - H.raw.length) + E.raw, Z = Z.substring(0, Z.length - D.raw.length) + E.raw, B = F.substring(Y.at(-1).raw.length).split(`
`);
                    continue
                }
            }
            return {
                type: "blockquote",
                raw: G,
                tokens: Y,
                text: Z
            }
        }
    }
    list(A) {
        let Q = this.rules.block.list.exec(A);
        if (Q) {
            let B = Q[1].trim(),
                G = B.length > 1,
                Z = {
                    type: "list",
                    raw: "",
                    ordered: G,
                    start: G ? +B.slice(0, -1) : "",
                    loose: !1,
                    items: []
                };
            if (B = G ? `\\d{1,9}\\${B.slice(-1)}` : `\\${B}`, this.options.pedantic) B = G ? B : "[*+-]";
            let Y = this.rules.other.listItemRegex(B),
                J = !1;
            while (A) {
                let I = !1,
                    W = "",
                    K = "";
                if (!(Q = Y.exec(A))) break;
                if (this.rules.block.hr.test(A)) break;
                W = Q[0], A = A.substring(W.length);
                let V = Q[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, ($) => " ".repeat(3 * $.length)),
                    H = A.split(`
`, 1)[0],
                    D = !V.trim(),
                    F = 0;
                if (this.options.pedantic) F = 2, K = V.trimStart();
                else if (D) F = Q[1].length + 1;
                else F = Q[2].search(this.rules.other.nonSpaceChar), F = F > 4 ? 1 : F, K = V.slice(F), F += Q[1].length;
                if (D && this.rules.other.blankLine.test(H)) W += H + `
`, A = A.substring(H.length + 1), I = !0;
                if (!I) {
                    let $ = this.rules.other.nextBulletRegex(F),
                        L = this.rules.other.hrRegex(F),
                        N = this.rules.other.fencesBeginRegex(F),
                        M = this.rules.other.headingBeginRegex(F),
                        R = this.rules.other.htmlBeginRegex(F);
                    while (A) {
                        let j = A.split(`
`, 1)[0],
                            P;
                        if (H = j, this.options.pedantic) H = H.replace(this.rules.other.listReplaceNesting, "  "), P = H;
                        else P = H.replace(this.rules.other.tabCharGlobal, "    ");
                        if (N.test(H)) break;
                        if (M.test(H)) break;
                        if (R.test(H)) break;
                        if ($.test(H)) break;
                        if (L.test(H)) break;
                        if (P.search(this.rules.other.nonSpaceChar) >= F || !H.trim()) K += `
` + P.slice(F);
                        else {
                            if (D) break;
                            if (V.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4) break;
                            if (N.test(V)) break;
                            if (M.test(V)) break;
                            if (L.test(V)) break;
                            K += `
` + H
                        }
                        if (!D && !H.trim()) D = !0;
                        W += j + `
`, A = A.substring(j.length + 1), V = P.slice(F)
                    }
                }
                if (!Z.loose) {
                    if (J) Z.loose = !0;
                    else if (this.rules.other.doubleBlankLine.test(W)) J = !0
                }
                let E = null,
                    z;
                if (this.options.gfm) {
                    if (E = this.rules.other.listIsTask.exec(K), E) z = E[0] !== "[ ] ", K = K.replace(this.rules.other.listReplaceTask, "")
                }
                Z.items.push({
                    type: "list_item",
                    raw: W,
                    task: !!E,
                    checked: z,
                    loose: !1,
                    text: K,
                    tokens: []
                }), Z.raw += W
            }
            let X = Z.items.at(-1);
            if (X) X.raw = X.raw.trimEnd(), X.text = X.text.trimEnd();
            else return;
            Z.raw = Z.raw.trimEnd();
            for (let I = 0; I < Z.items.length; I++)
                if (this.lexer.state.top = !1, Z.items[I].tokens = this.lexer.blockTokens(Z.items[I].text, []), !Z.loose) {
                    let W = Z.items[I].tokens.filter((V) => V.type === "space"),
                        K = W.length > 0 && W.some((V) => this.rules.other.anyLine.test(V.raw));
                    Z.loose = K
                } if (Z.loose)
                for (let I = 0; I < Z.items.length; I++) Z.items[I].loose = !0;
            return Z
        }
    }
    html(A) {
        let Q = this.rules.block.html.exec(A);
        if (Q) return {
            type: "html",
            block: !0,
            raw: Q[0],
            pre: Q[1] === "pre" || Q[1] === "script" || Q[1] === "style",
            text: Q[0]
        }
    }
    def(A) {
        let Q = this.rules.block.def.exec(A);
        if (Q) {
            let B = Q[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "),
                G = Q[2] ? Q[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "",
                Z = Q[3] ? Q[3].substring(1, Q[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : Q[3];
            return {
                type: "def",
                tag: B,
                raw: Q[0],
                href: G,
                title: Z
            }
        }
    }
    table(A) {
        let Q = this.rules.block.table.exec(A);
        if (!Q) return;
        if (!this.rules.other.tableDelimiter.test(Q[2])) return;
        let B = LY2(Q[1]),
            G = Q[2].replace(this.rules.other.tableAlignChars, "").split("|"),
            Z = Q[3]?.trim() ? Q[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [],
            Y = {
                type: "table",
                raw: Q[0],
                header: [],
                align: [],
                rows: []
            };
        if (B.length !== G.length) return;
        for (let J of G)
            if (this.rules.other.tableAlignRight.test(J)) Y.align.push("right");
            else if (this.rules.other.tableAlignCenter.test(J)) Y.align.push("center");
        else if (this.rules.other.tableAlignLeft.test(J)) Y.align.push("left");
        else Y.align.push(null);
        for (let J = 0; J < B.length; J++) Y.header.push({
            text: B[J],
            tokens: this.lexer.inline(B[J]),
            header: !0,
            align: Y.align[J]
        });
        for (let J of Z) Y.rows.push(LY2(J, Y.header.length).map((X, I) => {
            return {
                text: X,
                tokens: this.lexer.inline(X),
                header: !1,
                align: Y.align[I]
            }
        }));
        return Y
    }
    lheading(A) {
        let Q = this.rules.block.lheading.exec(A);
        if (Q) return {
            type: "heading",
            raw: Q[0],
            depth: Q[2].charAt(0) === "=" ? 1 : 2,
            text: Q[1],
            tokens: this.lexer.inline(Q[1])
        }
    }
    paragraph(A) {
        let Q = this.rules.block.paragraph.exec(A);
        if (Q) {
            let B = Q[1].charAt(Q[1].length - 1) === `
` ? Q[1].slice(0, -1) : Q[1];
            return {
                type: "paragraph",
                raw: Q[0],
                text: B,
                tokens: this.lexer.inline(B)
            }
        }
    }
    text(A) {
        let Q = this.rules.block.text.exec(A);
        if (Q) return {
            type: "text",
            raw: Q[0],
            text: Q[0],
            tokens: this.lexer.inline(Q[0])
        }
    }
    escape(A) {
        let Q = this.rules.inline.escape.exec(A);
        if (Q) return {
            type: "escape",
            raw: Q[0],
            text: Q[1]
        }
    }
    tag(A) {
        let Q = this.rules.inline.tag.exec(A);
        if (Q) {
            if (!this.lexer.state.inLink && this.rules.other.startATag.test(Q[0])) this.lexer.state.inLink = !0;
            else if (this.lexer.state.inLink && this.rules.other.endATag.test(Q[0])) this.lexer.state.inLink = !1;
            if (!this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(Q[0])) this.lexer.state.inRawBlock = !0;
            else if (this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(Q[0])) this.lexer.state.inRawBlock = !1;
            return {
                type: "html",
                raw: Q[0],
                inLink: this.lexer.state.inLink,
                inRawBlock: this.lexer.state.inRawBlock,
                block: !1,
                text: Q[0]
            }
        }
    }
    link(A) {
        let Q = this.rules.inline.link.exec(A);
        if (Q) {
            let B = Q[2].trim();
            if (!this.options.pedantic && this.rules.other.startAngleBracket.test(B)) {
                if (!this.rules.other.endAngleBracket.test(B)) return;
                let Y = YSA(B.slice(0, -1), "\\");
                if ((B.length - Y.length) % 2 === 0) return
            } else {
                let Y = CI5(Q[2], "()");
                if (Y > -1) {
                    let X = (Q[0].indexOf("!") === 0 ? 5 : 4) + Q[1].length + Y;
                    Q[2] = Q[2].substring(0, Y), Q[0] = Q[0].substring(0, X).trim(), Q[3] = ""
                }
            }
            let G = Q[2],
                Z = "";
            if (this.options.pedantic) {
                let Y = this.rules.other.pedanticHrefTitle.exec(G);
                if (Y) G = Y[1], Z = Y[3]
            } else Z = Q[3] ? Q[3].slice(1, -1) : "";
            if (G = G.trim(), this.rules.other.startAngleBracket.test(G))
                if (this.options.pedantic && !this.rules.other.endAngleBracket.test(B)) G = G.slice(1);
                else G = G.slice(1, -1);
            return OY2(Q, {
                href: G ? G.replace(this.rules.inline.anyPunctuation, "$1") : G,
                title: Z ? Z.replace(this.rules.inline.anyPunctuation, "$1") : Z
            }, Q[0], this.lexer, this.rules)
        }
    }
    reflink(A, Q) {
        let B;
        if ((B = this.rules.inline.reflink.exec(A)) || (B = this.rules.inline.nolink.exec(A))) {
            let G = (B[2] || B[1]).replace(this.rules.other.multipleSpaceGlobal, " "),
                Z = Q[G.toLowerCase()];
            if (!Z) {
                let Y = B[0].charAt(0);
                return {
                    type: "text",
                    raw: Y,
                    text: Y
                }
            }
            return OY2(B, Z, B[0], this.lexer, this.rules)
        }
    }
    emStrong(A, Q, B = "") {
        let G = this.rules.inline.emStrongLDelim.exec(A);
        if (!G) return;
        if (G[3] && B.match(this.rules.other.unicodeAlphaNumeric)) return;
        if (!(G[1] || G[2]) || !B || this.rules.inline.punctuation.exec(B)) {
            let Y = [...G[0]].length - 1,
                J, X, I = Y,
                W = 0,
                K = G[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
            K.lastIndex = 0, Q = Q.slice(-1 * A.length + Y);
            while ((G = K.exec(Q)) != null) {
                if (J = G[1] || G[2] || G[3] || G[4] || G[5] || G[6], !J) continue;
                if (X = [...J].length, G[3] || G[4]) {
                    I += X;
                    continue
                } else if (G[5] || G[6]) {
                    if (Y % 3 && !((Y + X) % 3)) {
                        W += X;
                        continue
                    }
                }
                if (I -= X, I > 0) continue;
                X = Math.min(X, X + I + W);
                let V = [...G[0]][0].length,
                    H = A.slice(0, Y + G.index + V + X);
                if (Math.min(Y, X) % 2) {
                    let F = H.slice(1, -1);
                    return {
                        type: "em",
                        raw: H,
                        text: F,
                        tokens: this.lexer.inlineTokens(F)
                    }
                }
                let D = H.slice(2, -2);
                return {
                    type: "strong",
                    raw: H,
                    text: D,
                    tokens: this.lexer.inlineTokens(D)
                }
            }
        }
    }
    codespan(A) {
        let Q = this.rules.inline.code.exec(A);
        if (Q) {
            let B = Q[2].replace(this.rules.other.newLineCharGlobal, " "),
                G = this.rules.other.nonSpaceChar.test(B),
                Z = this.rules.other.startingSpaceChar.test(B) && this.rules.other.endingSpaceChar.test(B);
            if (G && Z) B = B.substring(1, B.length - 1);
            return {
                type: "codespan",
                raw: Q[0],
                text: B
            }
        }
    }
    br(A) {
        let Q = this.rules.inline.br.exec(A);
        if (Q) return {
            type: "br",
            raw: Q[0]
        }
    }
    del(A) {
        let Q = this.rules.inline.del.exec(A);
        if (Q) return {
            type: "del",
            raw: Q[0],
            text: Q[2],
            tokens: this.lexer.inlineTokens(Q[2])
        }
    }
    autolink(A) {
        let Q = this.rules.inline.autolink.exec(A);
        if (Q) {
            let B, G;
            if (Q[2] === "@") B = Q[1], G = "mailto:" + B;
            else B = Q[1], G = B;
            return {
                type: "link",
                raw: Q[0],
                text: B,
                href: G,
                tokens: [{
                    type: "text",
                    raw: B,
                    text: B
                }]
            }
        }
    }
    url(A) {
        let Q;
        if (Q = this.rules.inline.url.exec(A)) {
            let B, G;
            if (Q[2] === "@") B = Q[0], G = "mailto:" + B;
            else {
                let Z;
                do Z = Q[0], Q[0] = this.rules.inline._backpedal.exec(Q[0])?.[0] ?? ""; while (Z !== Q[0]);
                if (B = Q[0], Q[1] === "www.") G = "http://" + Q[0];
                else G = Q[0]
            }
            return {
                type: "link",
                raw: Q[0],
                text: B,
                href: G,
                tokens: [{
                    type: "text",
                    raw: B,
                    text: B
                }]
            }
        }
    }
    inlineText(A) {
        let Q = this.rules.inline.text.exec(A);
        if (Q) {
            let B = this.lexer.state.inRawBlock;
            return {
                type: "text",
                raw: Q[0],
                text: Q[0],
                escaped: B
            }
        }
    }
}
