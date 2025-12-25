var KK = U((wn4) => {
    class N7A extends Error {
        name = "ProviderError";
        tryNextLink;
        constructor(A, Q = !0) {
            let B, G = !0;
            if (typeof Q === "boolean") B = void 0, G = Q;
            else if (Q != null && typeof Q === "object") B = Q.logger, G = Q.tryNextLink ?? !0;
            super(A);
            this.tryNextLink = G, Object.setPrototypeOf(this, N7A.prototype), B?.debug?.(`@smithy/property-provider ${G?"->":"(!)"} ${A}`)
        }
        static from(A, Q = !0) {
            return Object.assign(new this(A.message, Q), A)
        }
    }
    class h_1 extends N7A {
        name = "CredentialsProviderError";
        constructor(A, Q = !0) {
            super(A, Q);
            Object.setPrototypeOf(this, h_1.prototype)
        }
    }
    class g_1 extends N7A {
        name = "TokenProviderError";
        constructor(A, Q = !0) {
            super(A, Q);
            Object.setPrototypeOf(this, g_1.prototype)
        }
    }
    var Cn4 = (...A) => async () => {
        if (A.length === 0) throw new N7A("No providers in chain");
        let Q;
        for (let B of A) try {
            return await B()
        } catch (G) {
            if (Q = G, G?.tryNextLink) continue;
            throw G
        }
        throw Q
    }, $n4 = (A) => () => Promise.resolve(A), Un4 = (A, Q, B) => {
        let G, Z, Y, J = !1,
            X = async () => {
                if (!Z) Z = A();
                try {
                    G = await Z, Y = !0, J = !1
                } finally {
                    Z = void 0
                }
                return G
            };
        if (Q === void 0) return async (I) => {
            if (!Y || I?.forceRefresh) G = await X();
            return G
        };
        return async (I) => {
            if (!Y || I?.forceRefresh) G = await X();
            if (J) return G;
            if (B && !B(G)) return J = !0, G;
            if (Q(G)) return await X(), G;
            return G
        }
    };
    wn4.CredentialsProviderError = h_1;
    wn4.ProviderError = N7A;
    wn4.TokenProviderError = g_1;
    wn4.chain = Cn4;
    wn4.fromStatic = $n4;
    wn4.memoize = Un4
});
