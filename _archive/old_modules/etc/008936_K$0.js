class K$0 {

    constructor(A, {
        location: Q = P6.location,
        threshold: B = P6.threshold,
        distance: G = P6.distance,
        includeMatches: Z = P6.includeMatches,
        findAllMatches: Y = P6.findAllMatches,
        minMatchCharLength: J = P6.minMatchCharLength,
        isCaseSensitive: X = P6.isCaseSensitive,
        ignoreLocation: I = P6.ignoreLocation
    } = {}) {
        if (this.options = {
                location: Q,
                threshold: B,
                distance: G,
                includeMatches: Z,
                findAllMatches: Y,
                minMatchCharLength: J,
                isCaseSensitive: X,
                ignoreLocation: I
            }, this.pattern = X ? A : A.toLowerCase(), this.chunks = [], !this.pattern.length) return;
        let W = (V, H) => {
                this.chunks.push({
                    pattern: V,
                    alphabet: co5(V),
                    startIndex: H
                })
            },
            K = this.pattern.length;
        if (K > D4A) {
            let V = 0,
                H = K % D4A,
                D = K - H;
            while (V < D) W(this.pattern.substr(V, D4A), V), V += D4A;
            if (H) {
                let F = K - D4A;
                W(this.pattern.substr(F), F)
            }
        } else W(this.pattern, 0)
    }
    searchIn(A) {
        let {
            isCaseSensitive: Q,
            includeMatches: B
        } = this.options;
        if (!Q) A = A.toLowerCase();
        if (this.pattern === A) {
            let D = {
                isMatch: !0,
                score: 0
            };
            if (B) D.indices = [
                [0, A.length - 1]
            ];
            return D
        }
        let {
            location: G,
            distance: Z,
            threshold: Y,
            findAllMatches: J,
            minMatchCharLength: X,
            ignoreLocation: I
        } = this.options, W = [], K = 0, V = !1;
        this.chunks.forEach(({
            pattern: D,
            alphabet: F,
            startIndex: E
        }) => {
            let {
                isMatch: z,
                score: $,
                indices: L
            } = po5(A, D, F, {
                location: G + E,
                distance: Z,
                threshold: Y,
                findAllMatches: J,
                minMatchCharLength: X,
                includeMatches: B,
                ignoreLocation: I
            });
            if (z) V = !0;
            if (K += $, z && L) W = [...W, ...L]
        });
        let H = {
            isMatch: V,
            score: V ? K / this.chunks.length : 1
        };
        if (V && B) H.indices = W;
        return H
    }
}
