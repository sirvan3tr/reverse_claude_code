var kD0 = U((xvZ, pS2) => {
    var Qb5 = Nz();

    function Bb5(A) {
        if (A === null) return !0;
        var Q = A.length;
        return Q === 1 && A === "~" || Q === 4 && (A === "null" || A === "Null" || A === "NULL")
    }

    function Gb5() {
        return null
    }

    function Zb5(A) {
        return A === null
    }
    pS2.exports = new Qb5("tag:yaml.org,2002:null", {
        kind: "scalar",
        resolve: Bb5,
        construct: Gb5,
        predicate: Zb5,
        represent: {
            canonical: function() {
                return "~"
            },
            lowercase: function() {
                return "null"
            },
            uppercase: function() {
                return "NULL"
            },
            camelcase: function() {
                return "Null"
            },
            empty: function() {
                return ""
            }
        },
        defaultStyle: "lowercase"
    })
});
