var bD0 = U((yvZ, cS2) => {
    var Yb5 = Nz();

    function Jb5(A) {
        if (A === null) return !1;
        var Q = A.length;
        return Q === 4 && (A === "true" || A === "True" || A === "TRUE") || Q === 5 && (A === "false" || A === "False" || A === "FALSE")
    }

    function Xb5(A) {
        return A === "true" || A === "True" || A === "TRUE"
    }

    function Ib5(A) {
        return Object.prototype.toString.call(A) === "[object Boolean]"
    }
    cS2.exports = new Yb5("tag:yaml.org,2002:bool", {
        kind: "scalar",
        resolve: Jb5,
        construct: Xb5,
        predicate: Ib5,
        represent: {
            lowercase: function(A) {
                return A ? "true" : "false"
            },
            uppercase: function(A) {
                return A ? "TRUE" : "FALSE"
            },
            camelcase: function(A) {
                return A ? "True" : "False"
            }
        },
        defaultStyle: "lowercase"
    })
});
