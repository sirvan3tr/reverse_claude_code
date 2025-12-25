var GCA = U((f9Q) => {
    Object.defineProperty(f9Q, "__esModule", {
        value: !0
    });
    var DN1 = SO(),
        Q34 = HN1(),
        B34 = xO(),
        G34 = BdA();

    function k9Q(A, Q = 100, B = 1 / 0) {
        try {
            return zdA("", A, Q, B)
        } catch (G) {
            return {
                ERROR: `**non-serializable** (${G})`
            }
        }
    }

    function b9Q(A, Q = 3, B = 102400) {
        let G = k9Q(A, Q);
        if (X34(G) > B) return b9Q(A, Q - 1, B);
        return G
    }

    function zdA(A, Q, B = 1 / 0, G = 1 / 0, Z = Q34.memoBuilder()) {
        let [Y, J] = Z;
        if (Q == null || ["number", "boolean", "string"].includes(typeof Q) && !DN1.isNaN(Q)) return Q;
        let X = Z34(A, Q);
        if (!X.startsWith("[object ")) return X;
        if (Q.__sentry_skip_normalization__) return Q;
        let I = typeof Q.__sentry_override_normalization_depth__ === "number" ? Q.__sentry_override_normalization_depth__ : B;
        if (I === 0) return X.replace("object ", "");
        if (Y(Q)) return "[Circular ~]";
        let W = Q;
        if (W && typeof W.toJSON === "function") try {
            let D = W.toJSON();
            return zdA("", D, I - 1, G, Z)
        } catch (D) {}
        let K = Array.isArray(Q) ? [] : {},
            V = 0,
            H = B34.convertToPlainObject(Q);
        for (let D in H) {
            if (!Object.prototype.hasOwnProperty.call(H, D)) continue;
            if (V >= G) {
                K[D] = "[MaxProperties ~]";
                break
            }
            let F = H[D];
            K[D] = zdA(D, F, I - 1, G, Z), V++
        }
        return J(Q), K
    }

    function Z34(A, Q) {
        try {
            if (A === "domain" && Q && typeof Q === "object" && Q._events) return "[Domain]";
            if (A === "domainEmitter") return "[DomainEmitter]";
            if (typeof global < "u" && Q === global) return "[Global]";
            if (typeof window < "u" && Q === window) return "[Window]";
            if (typeof document < "u" && Q === document) return "[Document]";
            if (DN1.isVueViewModel(Q)) return "[VueViewModel]";
            if (DN1.isSyntheticEvent(Q)) return "[SyntheticEvent]";
            if (typeof Q === "number" && Q !== Q) return "[NaN]";
            if (typeof Q === "function") return `[Function: ${G34.getFunctionName(Q)}]`;
            if (typeof Q === "symbol") return `[${String(Q)}]`;
            if (typeof Q === "bigint") return `[BigInt: ${String(Q)}]`;
            let B = Y34(Q);
            if (/^HTML(\w*)Element$/.test(B)) return `[HTMLElement: ${B}]`;
            return `[object ${B}]`
        } catch (B) {
            return `**non-serializable** (${B})`
        }
    }

    function Y34(A) {
        let Q = Object.getPrototypeOf(A);
        return Q ? Q.constructor.name : "null prototype"
    }

    function J34(A) {
        return ~-encodeURI(A).split(/%..|./).length
    }

    function X34(A) {
        return J34(JSON.stringify(A))
    }

    function I34(A, Q) {
        let B = Q.replace(/\\/g, "/").replace(/[|\\{}()[\]^$+*?.]/g, "\\$&"),
            G = A;
        try {
            G = decodeURI(A)
        } catch (Z) {}
        return G.replace(/\\/g, "/").replace(/webpack:\/?/g, "").replace(new RegExp(`(file://)?/*${B}/*`, "ig"), "app:///")
    }
    f9Q.normalize = k9Q;
    f9Q.normalizeToSize = b9Q;
    f9Q.normalizeUrlToBase = I34;
    f9Q.walk = zdA
});
