var gI1 = U((EnZ, qu2) => {
    var CC0 = hI1();
    qu2.exports = {
        Validation: wu2(Gn5),
        MissingRef: wu2($C0)
    };

    function Gn5(A) {
        this.message = "validation failed", this.errors = A, this.ajv = this.validation = !0
    }
    $C0.message = function(A, Q) {
        return "can't resolve reference " + Q + " from id " + A
    };

    function $C0(A, Q, B) {
        this.message = B || $C0.message(A, Q), this.missingRef = CC0.url(A, Q), this.missingSchema = CC0.normalizeId(CC0.fullPath(this.missingRef))
    }

    function wu2(A) {
        return A.prototype = Object.create(Error.prototype), A.prototype.constructor = A, A
    }
});
