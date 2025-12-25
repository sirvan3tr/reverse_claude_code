var X9A = U((TCZ, Pz2) => {
    Pz2.exports = FL;
    var NZ1 = oo();
    ((FL.prototype = Object.create(NZ1.prototype)).constructor = FL).className = "OneOf";
    var jz2 = ao(),
        qZ1 = XD();

    function FL(A, Q, B, G) {
        if (!Array.isArray(Q)) B = Q, Q = void 0;
        if (NZ1.call(this, A, B), !(Q === void 0 || Array.isArray(Q))) throw TypeError("fieldNames must be an Array");
        this.oneof = Q || [], this.fieldsArray = [], this.comment = G
    }
    FL.fromJSON = function(Q, B) {
        return new FL(Q, B.oneof, B.options, B.comment)
    };
    FL.prototype.toJSON = function(Q) {
        var B = Q ? Boolean(Q.keepComments) : !1;
        return qZ1.toObject(["options", this.options, "oneof", this.oneof, "comment", B ? this.comment : void 0])
    };

    function Tz2(A) {
        if (A.parent) {
            for (var Q = 0; Q < A.fieldsArray.length; ++Q)
                if (!A.fieldsArray[Q].parent) A.parent.add(A.fieldsArray[Q])
        }
    }
    FL.prototype.add = function(Q) {
        if (!(Q instanceof jz2)) throw TypeError("field must be a Field");
        if (Q.parent && Q.parent !== this.parent) Q.parent.remove(Q);
        return this.oneof.push(Q.name), this.fieldsArray.push(Q), Q.partOf = this, Tz2(this), this
    };
    FL.prototype.remove = function(Q) {
        if (!(Q instanceof jz2)) throw TypeError("field must be a Field");
        var B = this.fieldsArray.indexOf(Q);
        if (B < 0) throw Error(Q + " is not a member of " + this);
        if (this.fieldsArray.splice(B, 1), B = this.oneof.indexOf(Q.name), B > -1) this.oneof.splice(B, 1);
        return Q.partOf = null, this
    };
    FL.prototype.onAdd = function(Q) {
        NZ1.prototype.onAdd.call(this, Q);
        var B = this;
        for (var G = 0; G < this.oneof.length; ++G) {
            var Z = Q.get(this.oneof[G]);
            if (Z && !Z.partOf) Z.partOf = B, B.fieldsArray.push(Z)
        }
        Tz2(this)
    };
    FL.prototype.onRemove = function(Q) {
        for (var B = 0, G; B < this.fieldsArray.length; ++B)
            if ((G = this.fieldsArray[B]).parent) G.parent.remove(G);
        NZ1.prototype.onRemove.call(this, Q)
    };
    Object.defineProperty(FL.prototype, "isProto3Optional", {
        get: function() {
            if (this.fieldsArray == null || this.fieldsArray.length !== 1) return !1;
            var A = this.fieldsArray[0];
            return A.options != null && A.options.proto3_optional === !0
        }
    });
    FL.d = function() {
        var Q = Array(arguments.length),
            B = 0;
        while (B < arguments.length) Q[B] = arguments[B++];
        return function(Z, Y) {
            qZ1.decorateType(Z.constructor).add(new FL(Y, Q)), Object.defineProperty(Z, Y, {
                get: qZ1.oneOfGetter(Q),
                set: qZ1.oneOfSetter(Q)
            })
        }
    }
});
