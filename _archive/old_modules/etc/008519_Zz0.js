var Zz0 = U((mcZ, eb2) => {
    eb2.exports = tb2;
    var nHA = jI();

    function tb2(A) {
        this.element = A
    }
    Object.defineProperties(tb2.prototype, {
        length: {
            get: nHA.shouldOverride
        },
        item: {
            value: nHA.shouldOverride
        },
        getNamedItem: {
            value: function(Q) {
                return this.element.getAttributeNode(Q)
            }
        },
        getNamedItemNS: {
            value: function(Q, B) {
                return this.element.getAttributeNodeNS(Q, B)
            }
        },
        setNamedItem: {
            value: nHA.nyi
        },
        setNamedItemNS: {
            value: nHA.nyi
        },
        removeNamedItem: {
            value: function(Q) {
                var B = this.element.getAttributeNode(Q);
                if (B) return this.element.removeAttribute(Q), B;
                nHA.NotFoundError()
            }
        },
        removeNamedItemNS: {
            value: function(Q, B) {
                var G = this.element.getAttributeNodeNS(Q, B);
                if (G) return this.element.removeAttributeNS(Q, B), G;
                nHA.NotFoundError()
            }
        }
    })
});
