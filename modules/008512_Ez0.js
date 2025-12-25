var Ez0 = U((icZ, $f2) => {
    $f2.exports = Fz0;
    var zc5 = pF(),
        Cf2 = HvA();

    function Fz0(A, Q) {
        Cf2.call(this), this.nodeType = zc5.COMMENT_NODE, this.ownerDocument = A, this._data = Q
    }
    var FvA = {
        get: function() {
            return this._data
        },
        set: function(A) {
            if (A === null || A === void 0) A = "";
            else A = String(A);
            if (this._data = A, this.rooted) this.ownerDocument.mutateValue(this)
        }
    };
    Fz0.prototype = Object.create(Cf2.prototype, {
        nodeName: {
            value: "#comment"
        },
        nodeValue: FvA,
        textContent: FvA,
        innerText: FvA,
        data: {
            get: FvA.get,
            set: function(A) {
                FvA.set.call(this, A === null ? "" : String(A))
            }
        },
        clone: {
            value: function() {
                return new Fz0(this.ownerDocument, this._data)
            }
        }
    })
});
