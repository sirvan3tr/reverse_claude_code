class Uc2 {
    constructor(A, {
        isCaseSensitive: Q = P6.isCaseSensitive,
        includeMatches: B = P6.includeMatches,
        minMatchCharLength: G = P6.minMatchCharLength,
        ignoreLocation: Z = P6.ignoreLocation,
        findAllMatches: Y = P6.findAllMatches,
        location: J = P6.location,
        threshold: X = P6.threshold,
        distance: I = P6.distance
    } = {}) {
        this.query = null, this.options = {
            isCaseSensitive: Q,
            includeMatches: B,
            minMatchCharLength: G,
            findAllMatches: Y,
            ignoreLocation: Z,
            location: J,
            threshold: X,
            distance: I
        }, this.pattern = Q ? A : A.toLowerCase(), this.query = no5(this.pattern, this.options)
    }
    static condition(A, Q) {
        return Q.useExtendedSearch
    }
    searchIn(A) {
        let Q = this.query;
        if (!Q) return {
            isMatch: !1,
            score: 1
        };
        let {
            includeMatches: B,
            isCaseSensitive: G
        } = this.options;
        A = G ? A : A.toLowerCase();
        let Z = 0,
            Y = [],
            J = 0;
        for (let X = 0, I = Q.length; X < I; X += 1) {
            let W = Q[X];
            Y.length = 0, Z = 0;
            for (let K = 0, V = W.length; K < V; K += 1) {
                let H = W[K],
                    {
                        isMatch: D,
                        indices: F,
                        score: E
                    } = H.search(A);
                if (D) {
                    if (Z += 1, J += E, B) {
                        let z = H.constructor.type;
                        if (ao5.has(z)) Y = [...Y, ...F];
                        else Y.push(F)
                    }
                } else {
                    J = 0, Z = 0, Y.length = 0;
                    break
                }
            }
            if (Z) {
                let K = {
                    isMatch: !0,
                    score: J / Z
                };
                if (B) K.indices = Y;
                return K
            }
        }
        return {
            isMatch: !1,
            score: 1
        }
    }
}

