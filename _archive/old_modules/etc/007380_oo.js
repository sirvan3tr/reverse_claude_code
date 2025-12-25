var oo = U((PCZ, Sz2) => {
    Sz2.exports = hF;
    hF.className = "ReflectionObject";
    var Qw5 = X9A(),
        QxA = XD(),
        LZ1, Bw5 = {
            enum_type: "OPEN",
            field_presence: "EXPLICIT",
            json_format: "ALLOW",
            message_encoding: "LENGTH_PREFIXED",
            repeated_field_encoding: "PACKED",
            utf8_validation: "VERIFY"
        },
        Gw5 = {
            enum_type: "CLOSED",
            field_presence: "EXPLICIT",
            json_format: "LEGACY_BEST_EFFORT",
            message_encoding: "LENGTH_PREFIXED",
            repeated_field_encoding: "EXPANDED",
            utf8_validation: "NONE"
        },
        Zw5 = {
            enum_type: "OPEN",
            field_presence: "IMPLICIT",
            json_format: "ALLOW",
            message_encoding: "LENGTH_PREFIXED",
            repeated_field_encoding: "PACKED",
            utf8_validation: "VERIFY"
        };

    function hF(A, Q) {
        if (!QxA.isString(A)) throw TypeError("name must be a string");
        if (Q && !QxA.isObject(Q)) throw TypeError("options must be an object");
        this.options = Q, this.parsedOptions = null, this.name = A, this._edition = null, this._defaultEdition = "proto2", this._features = {}, this._featuresResolved = !1, this.parent = null, this.resolved = !1, this.comment = null, this.filename = null
    }
    Object.defineProperties(hF.prototype, {
        root: {
            get: function() {
                var A = this;
                while (A.parent !== null) A = A.parent;
                return A
            }
        },
        fullName: {
            get: function() {
                var A = [this.name],
                    Q = this.parent;
                while (Q) A.unshift(Q.name), Q = Q.parent;
                return A.join(".")
            }
        }
    });
    hF.prototype.toJSON = function() {
        throw Error()
    };
    hF.prototype.onAdd = function(Q) {
        if (this.parent && this.parent !== Q) this.parent.remove(this);
        this.parent = Q, this.resolved = !1;
        var B = Q.root;
        if (B instanceof LZ1) B._handleAdd(this)
    };
    hF.prototype.onRemove = function(Q) {
        var B = Q.root;
        if (B instanceof LZ1) B._handleRemove(this);
        this.parent = null, this.resolved = !1
    };
    hF.prototype.resolve = function() {
        if (this.resolved) return this;
        if (this.root instanceof LZ1) this.resolved = !0;
        return this
    };
    hF.prototype._resolveFeaturesRecursive = function(Q) {
        return this._resolveFeatures(this._edition || Q)
    };
    hF.prototype._resolveFeatures = function(Q) {
        if (this._featuresResolved) return;
        var B = {};
        if (!Q) throw Error("Unknown edition for " + this.fullName);
        var G = Object.assign(this.options ? Object.assign({}, this.options.features) : {}, this._inferLegacyProtoFeatures(Q));
        if (this._edition) {
            if (Q === "proto2") B = Object.assign({}, Gw5);
            else if (Q === "proto3") B = Object.assign({}, Zw5);
            else if (Q === "2023") B = Object.assign({}, Bw5);
            else throw Error("Unknown edition: " + Q);
            this._features = Object.assign(B, G || {}), this._featuresResolved = !0;
            return
        }
        if (this.partOf instanceof Qw5) {
            var Z = Object.assign({}, this.partOf._features);
            this._features = Object.assign(Z, G || {})
        } else if (this.declaringField);
        else if (this.parent) {
            var Y = Object.assign({}, this.parent._features);
            this._features = Object.assign(Y, G || {})
        } else throw Error("Unable to find a parent for " + this.fullName);
        if (this.extensionField) this.extensionField._features = this._features;
        this._featuresResolved = !0
    };
    hF.prototype._inferLegacyProtoFeatures = function() {
        return {}
    };
    hF.prototype.getOption = function(Q) {
        if (this.options) return this.options[Q];
        return
    };
    hF.prototype.setOption = function(Q, B, G) {
        if (!this.options) this.options = {};
        if (/^features\./.test(Q)) QxA.setProperty(this.options, Q, B, G);
        else if (!G || this.options[Q] === void 0) {
            if (this.getOption(Q) !== B) this.resolved = !1;
            this.options[Q] = B
        }
        return this
    };
    hF.prototype.setParsedOption = function(Q, B, G) {
        if (!this.parsedOptions) this.parsedOptions = [];
        var Z = this.parsedOptions;
        if (G) {
            var Y = Z.find(function(I) {
                return Object.prototype.hasOwnProperty.call(I, Q)
            });
            if (Y) {
                var J = Y[Q];
                QxA.setProperty(J, G, B)
            } else Y = {}, Y[Q] = QxA.setProperty({}, G, B), Z.push(Y)
        } else {
            var X = {};
            X[Q] = B, Z.push(X)
        }
        return this
    };
    hF.prototype.setOptions = function(Q, B) {
        if (Q)
            for (var G = Object.keys(Q), Z = 0; Z < G.length; ++Z) this.setOption(G[Z], Q[G[Z]], B);
        return this
    };
    hF.prototype.toString = function() {
        var Q = this.constructor.className,
            B = this.fullName;
        if (B.length) return Q + " " + B;
        return Q
    };
    hF.prototype._editionToJSON = function() {
        if (!this._edition || this._edition === "proto3") return;
        return this._edition
    };
    hF._configure = function(A) {
        LZ1 = A
    }
});
