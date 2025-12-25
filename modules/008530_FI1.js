var FI1 = U((FlZ, Nh2) => {
    Nh2.exports = DI1;
    var Zl5 = pF(),
        qh2 = Vz0(),
        Yl5 = BI1();

    function DI1(A, Q, B, G) {
        qh2.call(this), this.nodeType = Zl5.DOCUMENT_TYPE_NODE, this.ownerDocument = A || null, this.name = Q, this.publicId = B || "", this.systemId = G || ""
    }
    DI1.prototype = Object.create(qh2.prototype, {
        nodeName: {
            get: function() {
                return this.name
            }
        },
        nodeValue: {
            get: function() {
                return null
            },
            set: function() {}
        },
        clone: {
            value: function() {
                return new DI1(this.ownerDocument, this.name, this.publicId, this.systemId)
            }
        },
        isEqual: {
            value: function(Q) {
                return this.name === Q.name && this.publicId === Q.publicId && this.systemId === Q.systemId
            }
        }
    });
    Object.defineProperties(DI1.prototype, Yl5)
});
