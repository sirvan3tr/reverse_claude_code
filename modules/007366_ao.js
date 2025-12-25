var ao = U((jCZ, _z2) => {
    _z2.exports = ID;
    var AxA = oo();
    ((ID.prototype = Object.create(AxA.prototype)).constructor = ID).className = "Field";
    var Rz2 = cP(),
        cI0 = I9A(),
        mK = XD(),
        eSA, Aw5 = /^required|optional|repeated$/;
    ID.fromJSON = function(Q, B) {
        var G = new ID(Q, B.id, B.type, B.rule, B.extend, B.options, B.comment);
        if (B.edition) G._edition = B.edition;
        return G._defaultEdition = "proto3", G
    };

    function ID(A, Q, B, G, Z, Y, J) {
        if (mK.isObject(G)) J = Z, Y = G, G = Z = void 0;
        else if (mK.isObject(Z)) J = Y, Y = Z, Z = void 0;
        if (AxA.call(this, A, Y), !mK.isInteger(Q) || Q < 0) throw TypeError("id must be a non-negative integer");
        if (!mK.isString(B)) throw TypeError("type must be a string");
        if (G !== void 0 && !Aw5.test(G = G.toString().toLowerCase())) throw TypeError("rule must be a string rule");
        if (Z !== void 0 && !mK.isString(Z)) throw TypeError("extend must be a string");
        if (G === "proto3_optional") G = "optional";
        this.rule = G && G !== "optional" ? G : void 0, this.type = B, this.id = Q, this.extend = Z || void 0, this.repeated = G === "repeated", this.map = !1, this.message = null, this.partOf = null, this.typeDefault = null, this.defaultValue = null, this.long = mK.Long ? cI0.long[B] !== void 0 : !1, this.bytes = B === "bytes", this.resolvedType = null, this.extensionField = null, this.declaringField = null, this.comment = J
    }
    Object.defineProperty(ID.prototype, "required", {
        get: function() {
            return this._features.field_presence === "LEGACY_REQUIRED"
        }
    });
    Object.defineProperty(ID.prototype, "optional", {
        get: function() {
            return !this.required
        }
    });
    Object.defineProperty(ID.prototype, "delimited", {
        get: function() {
            return this.resolvedType instanceof eSA && this._features.message_encoding === "DELIMITED"
        }
    });
    Object.defineProperty(ID.prototype, "packed", {
        get: function() {
            return this._features.repeated_field_encoding === "PACKED"
        }
    });
    Object.defineProperty(ID.prototype, "hasPresence", {
        get: function() {
            if (this.repeated || this.map) return !1;
            return this.partOf || this.declaringField || this.extensionField || this._features.field_presence !== "IMPLICIT"
        }
    });
    ID.prototype.setOption = function(Q, B, G) {
        return AxA.prototype.setOption.call(this, Q, B, G)
    };
    ID.prototype.toJSON = function(Q) {
        var B = Q ? Boolean(Q.keepComments) : !1;
        return mK.toObject(["edition", this._editionToJSON(), "rule", this.rule !== "optional" && this.rule || void 0, "type", this.type, "id", this.id, "extend", this.extend, "options", this.options, "comment", B ? this.comment : void 0])
    };
    ID.prototype.resolve = function() {
        if (this.resolved) return this;
        if ((this.typeDefault = cI0.defaults[this.type]) === void 0)
            if (this.resolvedType = (this.declaringField ? this.declaringField.parent : this.parent).lookupTypeOrEnum(this.type), this.resolvedType instanceof eSA) this.typeDefault = null;
            else this.typeDefault = this.resolvedType.values[Object.keys(this.resolvedType.values)[0]];
        else if (this.options && this.options.proto3_optional) this.typeDefault = null;
        if (this.options && this.options.default != null) {
            if (this.typeDefault = this.options.default, this.resolvedType instanceof Rz2 && typeof this.typeDefault === "string") this.typeDefault = this.resolvedType.values[this.typeDefault]
        }
        if (this.options) {
            if (this.options.packed !== void 0 && this.resolvedType && !(this.resolvedType instanceof Rz2)) delete this.options.packed;
            if (!Object.keys(this.options).length) this.options = void 0
        }
        if (this.long) {
            if (this.typeDefault = mK.Long.fromNumber(this.typeDefault, this.type.charAt(0) === "u"), Object.freeze) Object.freeze(this.typeDefault)
        } else if (this.bytes && typeof this.typeDefault === "string") {
            var Q;
            if (mK.base64.test(this.typeDefault)) mK.base64.decode(this.typeDefault, Q = mK.newBuffer(mK.base64.length(this.typeDefault)), 0);
            else mK.utf8.write(this.typeDefault, Q = mK.newBuffer(mK.utf8.length(this.typeDefault)), 0);
            this.typeDefault = Q
        }
        if (this.map) this.defaultValue = mK.emptyObject;
        else if (this.repeated) this.defaultValue = mK.emptyArray;
        else this.defaultValue = this.typeDefault;
        if (this.parent instanceof eSA) this.parent.ctor.prototype[this.name] = this.defaultValue;
        return AxA.prototype.resolve.call(this)
    };
    ID.prototype._inferLegacyProtoFeatures = function(Q) {
        if (Q !== "proto2" && Q !== "proto3") return {};
        var B = {};
        if (this.rule === "required") B.field_presence = "LEGACY_REQUIRED";
        if (this.parent && cI0.defaults[this.type] === void 0) {
            var G = this.parent.get(this.type.split(".").pop());
            if (G && G instanceof eSA && G.group) B.message_encoding = "DELIMITED"
        }
        if (this.getOption("packed") === !0) B.repeated_field_encoding = "PACKED";
        else if (this.getOption("packed") === !1) B.repeated_field_encoding = "EXPANDED";
        return B
    };
    ID.prototype._resolveFeatures = function(Q) {
        return AxA.prototype._resolveFeatures.call(this, this._edition || Q)
    };
    ID.d = function(Q, B, G, Z) {
        if (typeof B === "function") B = mK.decorateType(B).name;
        else if (B && typeof B === "object") B = mK.decorateEnum(B).name;
        return function(J, X) {
            mK.decorateType(J.constructor).add(new ID(X, Q, B, G, {
                default: Z
            }))
        }
    };
    ID._configure = function(Q) {
        eSA = Q
    }
});
