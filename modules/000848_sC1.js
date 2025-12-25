var sC1 = U((tM7, au0) => {
    function Sm9(A) {
        B.debug = B, B.default = B, B.coerce = I, B.disable = J, B.enable = Z, B.enabled = X, B.humanize = rC1(), B.destroy = W, Object.keys(A).forEach((K) => {
            B[K] = A[K]
        }), B.names = [], B.skips = [], B.formatters = {};

        function Q(K) {
            let V = 0;
            for (let H = 0; H < K.length; H++) V = (V << 5) - V + K.charCodeAt(H), V |= 0;
            return B.colors[Math.abs(V) % B.colors.length]
        }
        B.selectColor = Q;

        function B(K) {
            let V, H = null,
                D, F;

            function E(...z) {
                if (!E.enabled) return;
                let $ = E,
                    L = Number(new Date),
                    N = L - (V || L);
                if ($.diff = N, $.prev = V, $.curr = L, V = L, z[0] = B.coerce(z[0]), typeof z[0] !== "string") z.unshift("%O");
                let M = 0;
                z[0] = z[0].replace(/%([a-zA-Z%])/g, (j, P) => {
                    if (j === "%%") return "%";
                    M++;
                    let b = B.formatters[P];
                    if (typeof b === "function") {
                        let S = z[M];
                        j = b.call($, S), z.splice(M, 1), M--
                    }
                    return j
                }), B.formatArgs.call($, z), ($.log || B.log).apply($, z)
            }
            if (E.namespace = K, E.useColors = B.useColors(), E.color = B.selectColor(K), E.extend = G, E.destroy = B.destroy, Object.defineProperty(E, "enabled", {
                    enumerable: !0,
                    configurable: !1,
                    get: () => {
                        if (H !== null) return H;
                        if (D !== B.namespaces) D = B.namespaces, F = B.enabled(K);
                        return F
                    },
                    set: (z) => {
                        H = z
                    }
                }), typeof B.init === "function") B.init(E);
            return E
        }

        function G(K, V) {
            let H = B(this.namespace + (typeof V > "u" ? ":" : V) + K);
            return H.log = this.log, H
        }

        function Z(K) {
            B.save(K), B.namespaces = K, B.names = [], B.skips = [];
            let V = (typeof K === "string" ? K : "").trim().replace(" ", ",").split(",").filter(Boolean);
            for (let H of V)
                if (H[0] === "-") B.skips.push(H.slice(1));
                else B.names.push(H)
        }

        function Y(K, V) {
            let H = 0,
                D = 0,
                F = -1,
                E = 0;
            while (H < K.length)
                if (D < V.length && (V[D] === K[H] || V[D] === "*"))
                    if (V[D] === "*") F = D, E = H, D++;
                    else H++, D++;
            else if (F !== -1) D = F + 1, E++, H = E;
            else return !1;
            while (D < V.length && V[D] === "*") D++;
            return D === V.length
        }

        function J() {
            let K = [...B.names, ...B.skips.map((V) => "-" + V)].join(",");
            return B.enable(""), K
        }

        function X(K) {
            for (let V of B.skips)
                if (Y(K, V)) return !1;
            for (let V of B.names)
                if (Y(K, V)) return !0;
            return !1
        }

        function I(K) {
            if (K instanceof Error) return K.stack || K.message;
            return K
        }

        function W() {
            console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")
        }
        return B.enable(B.load()), B
    }
    au0.exports = Sm9
});
