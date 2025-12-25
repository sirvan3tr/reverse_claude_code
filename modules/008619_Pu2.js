var Pu2 = U((UnZ, Tu2) => {
    var pI1 = Tu2.exports = function() {
        this._cache = {}
    };
    pI1.prototype.put = function(Q, B) {
        this._cache[Q] = B
    };
    pI1.prototype.get = function(Q) {
        return this._cache[Q]
    };
    pI1.prototype.del = function(Q) {
        delete this._cache[Q]
    };
    pI1.prototype.clear = function() {
        this._cache = {}
    }
});
