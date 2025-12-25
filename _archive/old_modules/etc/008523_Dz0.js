var Dz0 = U((lcZ, zf2) => {
    zf2.exports = Hz0;
    var Df2 = jI(),
        Ff2 = pF(),
        Ef2 = HvA();

    function Hz0(A, Q) {
        Ef2.call(this), this.nodeType = Ff2.TEXT_NODE, this.ownerDocument = A, this._data = Q, this._index = void 0
    }
    var DvA = {
        get: function() {
            return this._data
        },
        set: function(A) {
            if (A === null || A === void 0) A = "";
            else A = String(A);
            if (A === this._data) return;
            if (this._data = A, this.rooted) this.ownerDocument.mutateValue(this);
            if (this.parentNode && this.parentNode._textchangehook) this.parentNode._textchangehook(this)
        }
    };
    Hz0.prototype = Object.create(Ef2.prototype, {
        nodeName: {
            value: "#text"
        },
        nodeValue: DvA,
        textContent: DvA,
        innerText: DvA,
        data: {
            get: DvA.get,
            set: function(A) {
                DvA.set.call(this, A === null ? "" : String(A))
            }
        },
        splitText: {
            value: function(Q) {
                if (Q > this._data.length || Q < 0) Df2.IndexSizeError();
                var B = this._data.substring(Q),
                    G = this.ownerDocument.createTextNode(B);
                this.data = this.data.substring(0, Q);
                var Z = this.parentNode;
                if (Z !== null) Z.insertBefore(G, this.nextSibling);
                return G
            }
        },
        wholeText: {
            get: function() {
                var Q = this.textContent;
                for (var B = this.nextSibling; B; B = B.nextSibling) {
                    if (B.nodeType !== Ff2.TEXT_NODE) break;
                    Q += B.textContent
                }
                return Q
            }
        },
        replaceWholeText: {
            value: Df2.nyi
        },
        clone: {
            value: function() {
                return new Hz0(this.ownerDocument, this._data)
            }
        }
    })
});
