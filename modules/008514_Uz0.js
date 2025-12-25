var Uz0 = U((acZ, Lf2) => {
    Lf2.exports = $z0;
    var wc5 = pF(),
        Nf2 = HvA();

    function $z0(A, Q, B) {
        Nf2.call(this), this.nodeType = wc5.PROCESSING_INSTRUCTION_NODE, this.ownerDocument = A, this.target = Q, this._data = B
    }
    var EvA = {
        get: function() {
            return this._data
        },
        set: function(A) {
            if (A === null || A === void 0) A = "";
            else A = String(A);
            if (this._data = A, this.rooted) this.ownerDocument.mutateValue(this)
        }
    };
    $z0.prototype = Object.create(Nf2.prototype, {
        nodeName: {
            get: function() {
                return this.target
            }
        },
        nodeValue: EvA,
        textContent: EvA,
        innerText: EvA,
        data: {
            get: EvA.get,
            set: function(A) {
                EvA.set.call(this, A === null ? "" : String(A))
            }
        },
        clone: {
            value: function() {
                return new $z0(this.ownerDocument, this.target, this._data)
            }
        },
        isEqual: {
            value: function(Q) {
                return this.target === Q.target && this._data === Q._data
            }
        }
    })
});
