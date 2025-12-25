var Cz0 = U((ncZ, qf2) => {
    qf2.exports = zz0;
    var Cc5 = pF(),
        $c5 = a9A(),
        wf2 = rX1(),
        JI1 = oHA(),
        Uc5 = QI1(),
        Uf2 = jI();

    function zz0(A) {
        wf2.call(this), this.nodeType = Cc5.DOCUMENT_FRAGMENT_NODE, this.ownerDocument = A
    }
    zz0.prototype = Object.create(wf2.prototype, {
        nodeName: {
            value: "#document-fragment"
        },
        nodeValue: {
            get: function() {
                return null
            },
            set: function() {}
        },
        textContent: Object.getOwnPropertyDescriptor(JI1.prototype, "textContent"),
        innerText: Object.getOwnPropertyDescriptor(JI1.prototype, "innerText"),
        querySelector: {
            value: function(A) {
                var Q = this.querySelectorAll(A);
                return Q.length ? Q[0] : null
            }
        },
        querySelectorAll: {
            value: function(A) {
                var Q = Object.create(this);
                Q.isHTML = !0, Q.getElementsByTagName = JI1.prototype.getElementsByTagName, Q.nextElement = Object.getOwnPropertyDescriptor(JI1.prototype, "firstElementChild").get;
                var B = Uc5(A, Q);
                return B.item ? B : new $c5(B)
            }
        },
        clone: {
            value: function() {
                return new zz0(this.ownerDocument)
            }
        },
        isEqual: {
            value: function(Q) {
                return !0
            }
        },
        innerHTML: {
            get: function() {
                return this.serialize()
            },
            set: Uf2.nyi
        },
        outerHTML: {
            get: function() {
                return this.serialize()
            },
            set: Uf2.nyi
        }
    })
});
