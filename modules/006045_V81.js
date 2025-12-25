function V81(A) {
    if (typeof A == "function") throw TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
    let {
        onEvent: Q = L30,
        onError: B = L30,
        onRetry: G = L30,
        onComment: Z
    } = A, Y = "", J = !0, X, I = "", W = "";

    function K(E) {
        let z = J ? E.replace(/^\xEF\xBB\xBF/, "") : E,
            [$, L] = wr3(`${Y}${z}`);
        for (let N of $) V(N);
        Y = L, J = !1
    }

    function V(E) {
        if (E === "") {
            D();
            return
        }
        if (E.startsWith(":")) {
            Z && Z(E.slice(E.startsWith(": ") ? 2 : 1));
            return
        }
        let z = E.indexOf(":");
        if (z !== -1) {
            let $ = E.slice(0, z),
                L = E[z + 1] === " " ? 2 : 1,
                N = E.slice(z + L);
            H($, N, E);
            return
        }
        H(E, "", E)
    }

    function H(E, z, $) {
        switch (E) {
            case "event":
                W = z;
                break;
            case "data":
                I = `${I}${z}
`;
                break;
            case "id":
                X = z.includes("\x00") ? void 0 : z;
                break;
            case "retry":
                /^\d+$/.test(z) ? G(parseInt(z, 10)) : B(new O30(`Invalid \`retry\` value: "${z}"`, {
                    type: "invalid-retry",
                    value: z,
                    line: $
                }));
                break;
            default:
                B(new O30(`Unknown field "${E.length>20?`${E.slice(0,20)}…`:E}"`, {
                    type: "unknown-field",
                    field: E,
                    value: z,
                    line: $
                }));
                break
        }
    }

    function D() {
        I.length > 0 && Q({
            id: X,
            event: W || void 0,
            data: I.endsWith(`
`) ? I.slice(0, -1) : I
        }), X = void 0, I = "", W = ""
    }

    function F(E = {}) {
        Y && E.consume && V(Y), J = !0, X = void 0, I = "", W = "", Y = ""
    }
    return {
        feed: K,
        reset: F
    }
}

