var yq1 = U((T2Q) => {
    Object.defineProperty(T2Q, "__esModule", {
        value: !0
    });
    var g94 = SO(),
        u94 = LE(),
        H5A = u94.getGlobalObject(),
        m94 = 80;

    function d94(A, Q = {}) {
        if (!A) return "<unknown>";
        try {
            let B = A,
                G = 5,
                Z = [],
                Y = 0,
                J = 0,
                X = " > ",
                I = X.length,
                W, K = Array.isArray(Q) ? Q : Q.keyAttrs,
                V = !Array.isArray(Q) && Q.maxStringLength || m94;
            while (B && Y++ < G) {
                if (W = p94(B, K), W === "html" || Y > 1 && J + Z.length * I + W.length >= V) break;
                Z.push(W), J += W.length, B = B.parentNode
            }
            return Z.reverse().join(X)
        } catch (B) {
            return "<unknown>"
        }
    }

    function p94(A, Q) {
        let B = A,
            G = [],
            Z, Y, J, X, I;
        if (!B || !B.tagName) return "";
        if (H5A.HTMLElement) {
            if (B instanceof HTMLElement && B.dataset && B.dataset.sentryComponent) return B.dataset.sentryComponent
        }
        G.push(B.tagName.toLowerCase());
        let W = Q && Q.length ? Q.filter((V) => B.getAttribute(V)).map((V) => [V, B.getAttribute(V)]) : null;
        if (W && W.length) W.forEach((V) => {
            G.push(`[${V[0]}="${V[1]}"]`)
        });
        else {
            if (B.id) G.push(`#${B.id}`);
            if (Z = B.className, Z && g94.isString(Z)) {
                Y = Z.split(/\s+/);
                for (I = 0; I < Y.length; I++) G.push(`.${Y[I]}`)
            }
        }
        let K = ["aria-label", "type", "name", "title", "alt"];
        for (I = 0; I < K.length; I++)
            if (J = K[I], X = B.getAttribute(J), X) G.push(`[${J}="${X}"]`);
        return G.join("")
    }

    function c94() {
        try {
            return H5A.document.location.href
        } catch (A) {
            return ""
        }
    }

    function l94(A) {
        if (H5A.document && H5A.document.querySelector) return H5A.document.querySelector(A);
        return null
    }

    function i94(A) {
        if (!H5A.HTMLElement) return null;
        let Q = A,
            B = 5;
        for (let G = 0; G < B; G++) {
            if (!Q) return null;
            if (Q instanceof HTMLElement && Q.dataset.sentryComponent) return Q.dataset.sentryComponent;
            Q = Q.parentNode
        }
        return null
    }
    T2Q.getComponentName = i94;
    T2Q.getDomElement = l94;
    T2Q.getLocationHref = c94;
    T2Q.htmlTreeAsString = d94
});
