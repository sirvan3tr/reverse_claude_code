var avA = O(() => {
    Bc2 = Object.prototype.hasOwnProperty;
    ko5 = {
        includeMatches: !1,
        findAllMatches: !1,
        minMatchCharLength: 1
    }, bo5 = {
        isCaseSensitive: !1,
        includeScore: !1,
        keys: [],
        shouldSort: !0,
        sortFn: (A, Q) => A.score === Q.score ? A.idx < Q.idx ? -1 : 1 : A.score < Q.score ? -1 : 1
    }, fo5 = {
        location: 0,
        threshold: 0.6,
        distance: 100
    }, ho5 = {
        useExtendedSearch: !1,
        getFn: vo5,
        ignoreLocation: !1,
        ignoreFieldNorm: !1,
        fieldNormWeight: 1
    }, P6 = {
        ...bo5,
        ...ko5,
        ...fo5,
        ...ho5
    }, go5 = /[^ ]+/g;
    Dc2 = class Dc2 extends jd {
        constructor(A) {
            super(A)
        }
        static get type() {
            return "exact"
        }
        static get multiRegex() {
            return /^="(.*)"$/
        }
        static get singleRegex() {
            return /^=(.*)$/
        }
        search(A) {
            let Q = A === this.pattern;
            return {
                isMatch: Q,
                score: Q ? 0 : 1,
                indices: [0, this.pattern.length - 1]
            }
        }
    };
    Fc2 = class Fc2 extends jd {
        constructor(A) {
            super(A)
        }
        static get type() {
            return "inverse-exact"
        }
        static get multiRegex() {
            return /^!"(.*)"$/
        }
        static get singleRegex() {
            return /^!(.*)$/
        }
        search(A) {
            let B = A.indexOf(this.pattern) === -1;
            return {
                isMatch: B,
                score: B ? 0 : 1,
                indices: [0, A.length - 1]
            }
        }
    };
    Ec2 = class Ec2 extends jd {
        constructor(A) {
            super(A)
        }
        static get type() {
            return "prefix-exact"
        }
        static get multiRegex() {
            return /^\^"(.*)"$/
        }
        static get singleRegex() {
            return /^\^(.*)$/
        }
        search(A) {
            let Q = A.startsWith(this.pattern);
            return {
                isMatch: Q,
                score: Q ? 0 : 1,
                indices: [0, this.pattern.length - 1]
            }
        }
    };
    zc2 = class zc2 extends jd {
        constructor(A) {
            super(A)
        }
        static get type() {
            return "inverse-prefix-exact"
        }
        static get multiRegex() {
            return /^!\^"(.*)"$/
        }
        static get singleRegex() {
            return /^!\^(.*)$/
        }
        search(A) {
            let Q = !A.startsWith(this.pattern);
            return {
                isMatch: Q,
                score: Q ? 0 : 1,
                indices: [0, A.length - 1]
            }
        }
    };
    Cc2 = class Cc2 extends jd {
        constructor(A) {
            super(A)
        }
        static get type() {
            return "suffix-exact"
        }
        static get multiRegex() {
            return /^"(.*)"\$$/
        }
        static get singleRegex() {
            return /^(.*)\$$/
        }
        search(A) {
            let Q = A.endsWith(this.pattern);
            return {
                isMatch: Q,
                score: Q ? 0 : 1,
                indices: [A.length - this.pattern.length, A.length - 1]
            }
        }
    };
    $c2 = class $c2 extends jd {
        constructor(A) {
            super(A)
        }
        static get type() {
            return "inverse-suffix-exact"
        }
        static get multiRegex() {
            return /^!"(.*)"\$$/
        }
        static get singleRegex() {
            return /^!(.*)\$$/
        }
        search(A) {
            let Q = !A.endsWith(this.pattern);
            return {
                isMatch: Q,
                score: Q ? 0 : 1,
                indices: [0, A.length - 1]
            }
        }
    };
    V$0 = class V$0 extends jd {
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
            super(A);
            this._bitapSearch = new K$0(A, {
                location: Q,
                threshold: B,
                distance: G,
                includeMatches: Z,
                findAllMatches: Y,
                minMatchCharLength: J,
                isCaseSensitive: X,
                ignoreLocation: I
            })
        }
        static get type() {
            return "fuzzy"
        }
        static get multiRegex() {
            return /^"(.*)"$/
        }
        static get singleRegex() {
            return /^(.*)$/
        }
        search(A) {
            return this._bitapSearch.searchIn(A)
        }
    };
    H$0 = class H$0 extends jd {
        constructor(A) {
            super(A)
        }
        static get type() {
            return "include"
        }
        static get multiRegex() {
            return /^'"(.*)"$/
        }
        static get singleRegex() {
            return /^'(.*)$/
        }
        search(A) {
            let Q = 0,
                B, G = [],
                Z = this.pattern.length;
            while ((B = A.indexOf(this.pattern, Q)) > -1) Q = B + Z, G.push([B, Q - 1]);
            let Y = !!G.length;
            return {
                isMatch: Y,
                score: Y ? 0 : 1,
                indices: G
            }
        }
    };
    Y$0 = [Dc2, H$0, Ec2, zc2, $c2, Cc2, Fc2, V$0], Yc2 = Y$0.length, lo5 = / +(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/;
    ao5 = new Set([V$0.type, H$0.type]);
    J$0 = [];
    vW1 = {
        AND: "$and",
        OR: "$or"
    }, I$0 = {
        PATH: "$path",
        PATTERN: "$val"
    };
    Wq.version = "7.0.0";
    Wq.createIndex = Hc2;
    Wq.parseIndex = mo5;
    Wq.config = P6;
    Wq.parseQuery = wc2;
    oo5(Uc2)
});

