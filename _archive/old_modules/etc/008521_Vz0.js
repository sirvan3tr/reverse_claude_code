var Vz0 = U((pcZ, Wf2) => {
    Wf2.exports = If2;
    var Jf2 = pF(),
        Hc5 = a9A(),
        Xf2 = jI(),
        Yf2 = Xf2.HierarchyRequestError,
        Dc5 = Xf2.NotFoundError;

    function If2() {
        Jf2.call(this)
    }
    If2.prototype = Object.create(Jf2.prototype, {
        hasChildNodes: {
            value: function() {
                return !1
            }
        },
        firstChild: {
            value: null
        },
        lastChild: {
            value: null
        },
        insertBefore: {
            value: function(A, Q) {
                if (!A.nodeType) throw TypeError("not a node");
                Yf2()
            }
        },
        replaceChild: {
            value: function(A, Q) {
                if (!A.nodeType) throw TypeError("not a node");
                Yf2()
            }
        },
        removeChild: {
            value: function(A) {
                if (!A.nodeType) throw TypeError("not a node");
                Dc5()
            }
        },
        removeChildren: {
            value: function() {}
        },
        childNodes: {
            get: function() {
                if (!this._childNodes) this._childNodes = new Hc5;
                return this._childNodes
            }
        }
    })
});
