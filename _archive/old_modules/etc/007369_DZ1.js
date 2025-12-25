var DZ1 = U((UCZ, Vz2) => {
    Vz2.exports = nk;
    var PU5 = dk();

    function nk(A) {
        if (A)
            for (var Q = Object.keys(A), B = 0; B < Q.length; ++B) this[Q[B]] = A[Q[B]]
    }
    nk.create = function(Q) {
        return this.$type.create(Q)
    };
    nk.encode = function(Q, B) {
        return this.$type.encode(Q, B)
    };
    nk.encodeDelimited = function(Q, B) {
        return this.$type.encodeDelimited(Q, B)
    };
    nk.decode = function(Q) {
        return this.$type.decode(Q)
    };
    nk.decodeDelimited = function(Q) {
        return this.$type.decodeDelimited(Q)
    };
    nk.verify = function(Q) {
        return this.$type.verify(Q)
    };
    nk.fromObject = function(Q) {
        return this.$type.fromObject(Q)
    };
    nk.toObject = function(Q, B) {
        return this.$type.toObject(Q, B)
    };
    nk.prototype.toJSON = function() {
        return this.$type.toObject(this, PU5.toJSONOptions)
    }
});
