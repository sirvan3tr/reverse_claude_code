class aR {
    options;
    renderer;
    textRenderer;
    constructor(A) {
        this.options = A || f2A, this.options.renderer = this.options.renderer || new WSA, this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new AG1
    }
    static parse(A, Q) {
        return new aR(Q).parse(A)
    }
    static parseInline(A, Q) {
        return new aR(Q).parseInline(A)
    }
    parse(A, Q = !0) {
        let B = "";
        for (let G = 0; G < A.length; G++) {
            let Z = A[G];
            if (this.options.extensions?.renderers?.[Z.type]) {
                let J = Z,
                    X = this.options.extensions.renderers[J.type].call({
                        parser: this
                    }, J);
                if (X !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(J.type)) {
                    B += X || "";
                    continue
                }
            }
            let Y = Z;
            switch (Y.type) {
                case "space": {
                    B += this.renderer.space(Y);
                    continue
                }
                case "hr": {
                    B += this.renderer.hr(Y);
                    continue
                }
                case "heading": {
                    B += this.renderer.heading(Y);
                    continue
                }
                case "code": {
                    B += this.renderer.code(Y);
                    continue
                }
                case "table": {
                    B += this.renderer.table(Y);
                    continue
                }
                case "blockquote": {
                    B += this.renderer.blockquote(Y);
                    continue
                }
                case "list": {
                    B += this.renderer.list(Y);
                    continue
                }
                case "html": {
                    B += this.renderer.html(Y);
                    continue
                }
                case "paragraph": {
                    B += this.renderer.paragraph(Y);
                    continue
                }
                case "text": {
                    let J = Y,
                        X = this.renderer.text(J);
                    while (G + 1 < A.length && A[G + 1].type === "text") J = A[++G], X += `
` + this.renderer.text(J);
                    if (Q) B += this.renderer.paragraph({
                        type: "paragraph",
                        raw: X,
                        text: X,
                        tokens: [{
                            type: "text",
                            raw: X,
                            text: X,
                            escaped: !0
                        }]
                    });
                    else B += X;
                    continue
                }
                default: {
                    let J = 'Token with "' + Y.type + '" type was not found.';
                    if (this.options.silent) return console.error(J), "";
                    else throw Error(J)
                }
            }
        }
        return B
    }
    parseInline(A, Q = this.renderer) {
        let B = "";
        for (let G = 0; G < A.length; G++) {
            let Z = A[G];
            if (this.options.extensions?.renderers?.[Z.type]) {
                let J = this.options.extensions.renderers[Z.type].call({
                    parser: this
                }, Z);
                if (J !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(Z.type)) {
                    B += J || "";
                    continue
                }
            }
            let Y = Z;
            switch (Y.type) {
                case "escape": {
                    B += Q.text(Y);
                    break
                }
                case "html": {
                    B += Q.html(Y);
                    break
                }
                case "link": {
                    B += Q.link(Y);
                    break
                }
                case "image": {
                    B += Q.image(Y);
                    break
                }
                case "strong": {
                    B += Q.strong(Y);
                    break
                }
                case "em": {
                    B += Q.em(Y);
                    break
                }
                case "codespan": {
                    B += Q.codespan(Y);
                    break
                }
                case "br": {
                    B += Q.br(Y);
                    break
                }
                case "del": {
                    B += Q.del(Y);
                    break
                }
                case "text": {
                    B += Q.text(Y);
                    break
                }
                default: {
                    let J = 'Token with "' + Y.type + '" type was not found.';
                    if (this.options.silent) return console.error(J), "";
                    else throw Error(J)
                }
            }
        }
        return B
    }
}
