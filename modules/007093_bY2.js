class bY2 {
    defaults = tY0();
    options = this.setOptions;
    parse = this.parseMarkdown(!0);
    parseInline = this.parseMarkdown(!1);
    Parser = aR;
    Renderer = WSA;
    TextRenderer = AG1;
    Lexer = q$;
    Tokenizer = ISA;
    Hooks = XSA;
    constructor(...A) {
        this.use(...A)
    }
    walkTokens(A, Q) {
        let B = [];
        for (let G of A) switch (B = B.concat(Q.call(this, G)), G.type) {
            case "table": {
                let Z = G;
                for (let Y of Z.header) B = B.concat(this.walkTokens(Y.tokens, Q));
                for (let Y of Z.rows)
                    for (let J of Y) B = B.concat(this.walkTokens(J.tokens, Q));
                break
            }
            case "list": {
                let Z = G;
                B = B.concat(this.walkTokens(Z.items, Q));
                break
            }
            default: {
                let Z = G;
                if (this.defaults.extensions?.childTokens?.[Z.type]) this.defaults.extensions.childTokens[Z.type].forEach((Y) => {
                    let J = Z[Y].flat(1 / 0);
                    B = B.concat(this.walkTokens(J, Q))
                });
                else if (Z.tokens) B = B.concat(this.walkTokens(Z.tokens, Q))
            }
        }
        return B
    }
    use(...A) {
        let Q = this.defaults.extensions || {
            renderers: {},
            childTokens: {}
        };
        return A.forEach((B) => {
            let G = {
                ...B
            };
            if (G.async = this.defaults.async || G.async || !1, B.extensions) B.extensions.forEach((Z) => {
                if (!Z.name) throw Error("extension name required");
                if ("renderer" in Z) {
                    let Y = Q.renderers[Z.name];
                    if (Y) Q.renderers[Z.name] = function(...J) {
                        let X = Z.renderer.apply(this, J);
                        if (X === !1) X = Y.apply(this, J);
                        return X
                    };
                    else Q.renderers[Z.name] = Z.renderer
                }
                if ("tokenizer" in Z) {
                    if (!Z.level || Z.level !== "block" && Z.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
                    let Y = Q[Z.level];
                    if (Y) Y.unshift(Z.tokenizer);
                    else Q[Z.level] = [Z.tokenizer];
                    if (Z.start) {
                        if (Z.level === "block")
                            if (Q.startBlock) Q.startBlock.push(Z.start);
                            else Q.startBlock = [Z.start];
                        else if (Z.level === "inline")
                            if (Q.startInline) Q.startInline.push(Z.start);
                            else Q.startInline = [Z.start]
                    }
                }
                if ("childTokens" in Z && Z.childTokens) Q.childTokens[Z.name] = Z.childTokens
            }), G.extensions = Q;
            if (B.renderer) {
                let Z = this.defaults.renderer || new WSA(this.defaults);
                for (let Y in B.renderer) {
                    if (!(Y in Z)) throw Error(`renderer '${Y}' does not exist`);
                    if (["options", "parser"].includes(Y)) continue;
                    let J = Y,
                        X = B.renderer[J],
                        I = Z[J];
                    Z[J] = (...W) => {
                        let K = X.apply(Z, W);
                        if (K === !1) K = I.apply(Z, W);
                        return K || ""
                    }
                }
                G.renderer = Z
            }
            if (B.tokenizer) {
                let Z = this.defaults.tokenizer || new ISA(this.defaults);
                for (let Y in B.tokenizer) {
                    if (!(Y in Z)) throw Error(`tokenizer '${Y}' does not exist`);
                    if (["options", "rules", "lexer"].includes(Y)) continue;
                    let J = Y,
                        X = B.tokenizer[J],
                        I = Z[J];
                    Z[J] = (...W) => {
                        let K = X.apply(Z, W);
                        if (K === !1) K = I.apply(Z, W);
                        return K
                    }
                }
                G.tokenizer = Z
            }
            if (B.hooks) {
                let Z = this.defaults.hooks || new XSA;
                for (let Y in B.hooks) {
                    if (!(Y in Z)) throw Error(`hook '${Y}' does not exist`);
                    if (["options", "block"].includes(Y)) continue;
                    let J = Y,
                        X = B.hooks[J],
                        I = Z[J];
                    if (XSA.passThroughHooks.has(Y)) Z[J] = (W) => {
                        if (this.defaults.async) return Promise.resolve(X.call(Z, W)).then((V) => {
                            return I.call(Z, V)
                        });
                        let K = X.call(Z, W);
                        return I.call(Z, K)
                    };
                    else Z[J] = (...W) => {
                        let K = X.apply(Z, W);
                        if (K === !1) K = I.apply(Z, W);
                        return K
                    }
                }
                G.hooks = Z
            }
            if (B.walkTokens) {
                let Z = this.defaults.walkTokens,
                    Y = B.walkTokens;
                G.walkTokens = function(J) {
                    let X = [];
                    if (X.push(Y.call(this, J)), Z) X = X.concat(Z.call(this, J));
                    return X
                }
            }
            this.defaults = {
                ...this.defaults,
                ...G
            }
        }), this
    }
    setOptions(A) {
        return this.defaults = {
            ...this.defaults,
            ...A
        }, this
    }
    lexer(A, Q) {
        return q$.lex(A, Q ?? this.defaults)
    }
    parser(A, Q) {
        return aR.parse(A, Q ?? this.defaults)
    }
    parseMarkdown(A) {
        return (B, G) => {
            let Z = {
                    ...G
                },
                Y = {
                    ...this.defaults,
                    ...Z
                },
                J = this.onError(!!Y.silent, !!Y.async);
            if (this.defaults.async === !0 && Z.async === !1) return J(Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
            if (typeof B > "u" || B === null) return J(Error("marked(): input parameter is undefined or null"));
            if (typeof B !== "string") return J(Error("marked(): input parameter is of type " + Object.prototype.toString.call(B) + ", string expected"));
            if (Y.hooks) Y.hooks.options = Y, Y.hooks.block = A;
            let X = Y.hooks ? Y.hooks.provideLexer() : A ? q$.lex : q$.lexInline,
                I = Y.hooks ? Y.hooks.provideParser() : A ? aR.parse : aR.parseInline;
            if (Y.async) return Promise.resolve(Y.hooks ? Y.hooks.preprocess(B) : B).then((W) => X(W, Y)).then((W) => Y.hooks ? Y.hooks.processAllTokens(W) : W).then((W) => Y.walkTokens ? Promise.all(this.walkTokens(W, Y.walkTokens)).then(() => W) : W).then((W) => I(W, Y)).then((W) => Y.hooks ? Y.hooks.postprocess(W) : W).catch(J);
            try {
                if (Y.hooks) B = Y.hooks.preprocess(B);
                let W = X(B, Y);
                if (Y.hooks) W = Y.hooks.processAllTokens(W);
                if (Y.walkTokens) this.walkTokens(W, Y.walkTokens);
                let K = I(W, Y);
                if (Y.hooks) K = Y.hooks.postprocess(K);
                return K
            } catch (W) {
                return J(W)
            }
        }
    }
    onError(A, Q) {
        return (B) => {
            if (B.message += `
Please report this to https://github.com/markedjs/marked.`, A) {
                let G = "<p>An error occurred:</p><pre>" + kk(B.message + "", !0) + "</pre>";
                if (Q) return Promise.resolve(G);
                return G
            }
            if (Q) return Promise.reject(B);
            throw B
        }
    }
}

