class WSA {
    options;
    parser;
    constructor(A) {
        this.options = A || f2A
    }
    space(A) {
        return ""
    }
    code({
        text: A,
        lang: Q,
        escaped: B
    }) {
        let G = (Q || "").match(w$.notSpaceStart)?.[0],
            Z = A.replace(w$.endingNewline, "") + `
`;
        if (!G) return "<pre><code>" + (B ? Z : kk(Z, !0)) + `</code></pre>
`;
        return '<pre><code class="language-' + kk(G) + '">' + (B ? Z : kk(Z, !0)) + `</code></pre>
`
    }
    blockquote({
        tokens: A
    }) {
        return `<blockquote>
${this.parser.parse(A)}</blockquote>
`
    }
    html({
        text: A
    }) {
        return A
    }
    heading({
        tokens: A,
        depth: Q
    }) {
        return `<h${Q}>${this.parser.parseInline(A)}</h${Q}>
`
    }
    hr(A) {
        return `<hr>
`
    }
    list(A) {
        let {
            ordered: Q,
            start: B
        } = A, G = "";
        for (let J = 0; J < A.items.length; J++) {
            let X = A.items[J];
            G += this.listitem(X)
        }
        let Z = Q ? "ol" : "ul",
            Y = Q && B !== 1 ? ' start="' + B + '"' : "";
        return "<" + Z + Y + `>
` + G + "</" + Z + `>
`
    }
    listitem(A) {
        let Q = "";
        if (A.task) {
            let B = this.checkbox({
                checked: !!A.checked
            });
            if (A.loose)
                if (A.tokens[0]?.type === "paragraph") {
                    if (A.tokens[0].text = B + " " + A.tokens[0].text, A.tokens[0].tokens && A.tokens[0].tokens.length > 0 && A.tokens[0].tokens[0].type === "text") A.tokens[0].tokens[0].text = B + " " + kk(A.tokens[0].tokens[0].text), A.tokens[0].tokens[0].escaped = !0
                } else A.tokens.unshift({
                    type: "text",
                    raw: B + " ",
                    text: B + " ",
                    escaped: !0
                });
            else Q += B + " "
        }
        return Q += this.parser.parse(A.tokens, !!A.loose), `<li>${Q}</li>
`
    }
    checkbox({
        checked: A
    }) {
        return "<input " + (A ? 'checked="" ' : "") + 'disabled="" type="checkbox">'
    }
    paragraph({
        tokens: A
    }) {
        return `<p>${this.parser.parseInline(A)}</p>
`
    }
    table(A) {
        let Q = "",
            B = "";
        for (let Z = 0; Z < A.header.length; Z++) B += this.tablecell(A.header[Z]);
        Q += this.tablerow({
            text: B
        });
        let G = "";
        for (let Z = 0; Z < A.rows.length; Z++) {
            let Y = A.rows[Z];
            B = "";
            for (let J = 0; J < Y.length; J++) B += this.tablecell(Y[J]);
            G += this.tablerow({
                text: B
            })
        }
        if (G) G = `<tbody>${G}</tbody>`;
        return `<table>
<thead>
` + Q + `</thead>
` + G + `</table>
`
    }
    tablerow({
        text: A
    }) {
        return `<tr>
${A}</tr>
`
    }
    tablecell(A) {
        let Q = this.parser.parseInline(A.tokens),
            B = A.header ? "th" : "td";
        return (A.align ? `<${B} align="${A.align}">` : `<${B}>`) + Q + `</${B}>
`
    }
    strong({
        tokens: A
    }) {
        return `<strong>${this.parser.parseInline(A)}</strong>`
    }
    em({
        tokens: A
    }) {
        return `<em>${this.parser.parseInline(A)}</em>`
    }
    codespan({
        text: A
    }) {
        return `<code>${kk(A,!0)}</code>`
    }
    br(A) {
        return "<br>"
    }
    del({
        tokens: A
    }) {
        return `<del>${this.parser.parseInline(A)}</del>`
    }
    link({
        href: A,
        title: Q,
        tokens: B
    }) {
        let G = this.parser.parseInline(B),
            Z = NY2(A);
        if (Z === null) return G;
        A = Z;
        let Y = '<a href="' + A + '"';
        if (Q) Y += ' title="' + kk(Q) + '"';
        return Y += ">" + G + "</a>", Y
    }
    image({
        href: A,
        title: Q,
        text: B
    }) {
        let G = NY2(A);
        if (G === null) return kk(B);
        A = G;
        let Z = `<img src="${A}" alt="${B}"`;
        if (Q) Z += ` title="${kk(Q)}"`;
        return Z += ">", Z
    }
    text(A) {
        return "tokens" in A && A.tokens ? this.parser.parseInline(A.tokens) : ("escaped" in A) && A.escaped ? A.text : kk(A.text)
    }
}
