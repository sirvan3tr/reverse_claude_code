var KZ1 = U((zCZ, Xz2) => {
    Xz2.exports = lm;
    var OI0 = ao();
    ((lm.prototype = Object.create(OI0.prototype)).constructor = lm).className = "MapField";
    var jU5 = I9A(),
        nSA = XD();

    function lm(A, Q, B, G, Z, Y) {
        if (OI0.call(this, A, Q, G, void 0, void 0, Z, Y), !nSA.isString(B)) throw TypeError("keyType must be a string");
        this.keyType = B, this.resolvedKeyType = null, this.map = !0
    }
    lm.fromJSON = function(Q, B) {
        return new lm(Q, B.id, B.keyType, B.type, B.options, B.comment)
    };
    lm.prototype.toJSON = function(Q) {
        var B = Q ? Boolean(Q.keepComments) : !1;
        return nSA.toObject(["keyType", this.keyType, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", B ? this.comment : void 0])
    };
    lm.prototype.resolve = function() {
        if (this.resolved) return this;
        if (jU5.mapKey[this.keyType] === void 0) throw Error("invalid key type: " + this.keyType);
        return OI0.prototype.resolve.call(this)
    };
    lm.d = function(Q, B, G) {
        if (typeof G === "function") G = nSA.decorateType(G).name;
        else if (G && typeof G === "object") G = nSA.decorateEnum(G).name;
        return function(Y, J) {
            nSA.decorateType(Y.constructor).add(new lm(J, Q, B, G))
        }
    }
});
