var qVA = U((ECZ, Jz2) => {
    Jz2.exports = G7;
    var IZ1 = oo();
    ((G7.prototype = Object.create(IZ1.prototype)).constructor = G7).className = "Namespace";
    var LI0 = ao(),
        WZ1 = XD(),
        _U5 = X9A(),
        Y9A, wVA, J9A;
    G7.fromJSON = function(Q, B) {
        return new G7(Q, B.options).addJSON(B.nested)
    };

    function Zz2(A, Q) {
        if (!(A && A.length)) return;
        var B = {};
        for (var G = 0; G < A.length; ++G) B[A[G].name] = A[G].toJSON(Q);
        return B
    }
    G7.arrayToJSON = Zz2;
    G7.isReservedId = function(Q, B) {
        if (Q) {
            for (var G = 0; G < Q.length; ++G)
                if (typeof Q[G] !== "string" && Q[G][0] <= B && Q[G][1] > B) return !0
        }
        return !1
    };
    G7.isReservedName = function(Q, B) {
        if (Q) {
            for (var G = 0; G < Q.length; ++G)
                if (Q[G] === B) return !0
        }
        return !1
    };

    function G7(A, Q) {
        IZ1.call(this, A, Q), this.nested = void 0, this._nestedArray = null, this._lookupCache = {}, this._needsRecursiveFeatureResolution = !0, this._needsRecursiveResolve = !0
    }

    function Yz2(A) {
        A._nestedArray = null, A._lookupCache = {};
        var Q = A;
        while (Q = Q.parent) Q._lookupCache = {};
        return A
    }
    Object.defineProperty(G7.prototype, "nestedArray", {
        get: function() {
            return this._nestedArray || (this._nestedArray = WZ1.toArray(this.nested))
        }
    });
    G7.prototype.toJSON = function(Q) {
        return WZ1.toObject(["options", this.options, "nested", Zz2(this.nestedArray, Q)])
    };
    G7.prototype.addJSON = function(Q) {
        var B = this;
        if (Q)
            for (var G = Object.keys(Q), Z = 0, Y; Z < G.length; ++Z) Y = Q[G[Z]], B.add((Y.fields !== void 0 ? Y9A.fromJSON : Y.values !== void 0 ? J9A.fromJSON : Y.methods !== void 0 ? wVA.fromJSON : Y.id !== void 0 ? LI0.fromJSON : G7.fromJSON)(G[Z], Y));
        return this
    };
    G7.prototype.get = function(Q) {
        return this.nested && this.nested[Q] || null
    };
    G7.prototype.getEnum = function(Q) {
        if (this.nested && this.nested[Q] instanceof J9A) return this.nested[Q].values;
        throw Error("no such enum: " + Q)
    };
    G7.prototype.add = function(Q) {
        if (!(Q instanceof LI0 && Q.extend !== void 0 || Q instanceof Y9A || Q instanceof _U5 || Q instanceof J9A || Q instanceof wVA || Q instanceof G7)) throw TypeError("object must be a valid nested object");
        if (!this.nested) this.nested = {};
        else {
            var B = this.get(Q.name);
            if (B)
                if (B instanceof G7 && Q instanceof G7 && !(B instanceof Y9A || B instanceof wVA)) {
                    var G = B.nestedArray;
                    for (var Z = 0; Z < G.length; ++Z) Q.add(G[Z]);
                    if (this.remove(B), !this.nested) this.nested = {};
                    Q.setOptions(B.options, !0)
                } else throw Error("duplicate name '" + Q.name + "' in " + this)
        }
        if (this.nested[Q.name] = Q, !(this instanceof Y9A || this instanceof wVA || this instanceof J9A || this instanceof LI0)) {
            if (!Q._edition) Q._edition = Q._defaultEdition
        }
        this._needsRecursiveFeatureResolution = !0, this._needsRecursiveResolve = !0;
        var Y = this;
        while (Y = Y.parent) Y._needsRecursiveFeatureResolution = !0, Y._needsRecursiveResolve = !0;
        return Q.onAdd(this), Yz2(this)
    };
    G7.prototype.remove = function(Q) {
        if (!(Q instanceof IZ1)) throw TypeError("object must be a ReflectionObject");
        if (Q.parent !== this) throw Error(Q + " is not a member of " + this);
        if (delete this.nested[Q.name], !Object.keys(this.nested).length) this.nested = void 0;
        return Q.onRemove(this), Yz2(this)
    };
    G7.prototype.define = function(Q, B) {
        if (WZ1.isString(Q)) Q = Q.split(".");
        else if (!Array.isArray(Q)) throw TypeError("illegal path");
        if (Q && Q.length && Q[0] === "") throw Error("path must be relative");
        var G = this;
        while (Q.length > 0) {
            var Z = Q.shift();
            if (G.nested && G.nested[Z]) {
                if (G = G.nested[Z], !(G instanceof G7)) throw Error("path conflicts with non-namespace objects")
            } else G.add(G = new G7(Z))
        }
        if (B) G.addJSON(B);
        return G
    };
    G7.prototype.resolveAll = function() {
        if (!this._needsRecursiveResolve) return this;
        this._resolveFeaturesRecursive(this._edition);
        var Q = this.nestedArray,
            B = 0;
        this.resolve();
        while (B < Q.length)
            if (Q[B] instanceof G7) Q[B++].resolveAll();
            else Q[B++].resolve();
        return this._needsRecursiveResolve = !1, this
    };
    G7.prototype._resolveFeaturesRecursive = function(Q) {
        if (!this._needsRecursiveFeatureResolution) return this;
        return this._needsRecursiveFeatureResolution = !1, Q = this._edition || Q, IZ1.prototype._resolveFeaturesRecursive.call(this, Q), this.nestedArray.forEach((B) => {
            B._resolveFeaturesRecursive(Q)
        }), this
    };
    G7.prototype.lookup = function(Q, B, G) {
        if (typeof B === "boolean") G = B, B = void 0;
        else if (B && !Array.isArray(B)) B = [B];
        if (WZ1.isString(Q) && Q.length) {
            if (Q === ".") return this.root;
            Q = Q.split(".")
        } else if (!Q.length) return this;
        var Z = Q.join(".");
        if (Q[0] === "") return this.root.lookup(Q.slice(1), B);
        var Y = this.root._fullyQualifiedObjects && this.root._fullyQualifiedObjects["." + Z];
        if (Y && (!B || B.indexOf(Y.constructor) > -1)) return Y;
        if (Y = this._lookupImpl(Q, Z), Y && (!B || B.indexOf(Y.constructor) > -1)) return Y;
        if (G) return null;
        var J = this;
        while (J.parent) {
            if (Y = J.parent._lookupImpl(Q, Z), Y && (!B || B.indexOf(Y.constructor) > -1)) return Y;
            J = J.parent
        }
        return null
    };
    G7.prototype._lookupImpl = function(Q, B) {
        if (Object.prototype.hasOwnProperty.call(this._lookupCache, B)) return this._lookupCache[B];
        var G = this.get(Q[0]),
            Z = null;
        if (G) {
            if (Q.length === 1) Z = G;
            else if (G instanceof G7) Q = Q.slice(1), Z = G._lookupImpl(Q, Q.join("."))
        } else
            for (var Y = 0; Y < this.nestedArray.length; ++Y)
                if (this._nestedArray[Y] instanceof G7 && (G = this._nestedArray[Y]._lookupImpl(Q, B))) Z = G;
        return this._lookupCache[B] = Z, Z
    };
    G7.prototype.lookupType = function(Q) {
        var B = this.lookup(Q, [Y9A]);
        if (!B) throw Error("no such type: " + Q);
        return B
    };
    G7.prototype.lookupEnum = function(Q) {
        var B = this.lookup(Q, [J9A]);
        if (!B) throw Error("no such Enum '" + Q + "' in " + this);
        return B
    };
    G7.prototype.lookupTypeOrEnum = function(Q) {
        var B = this.lookup(Q, [Y9A, J9A]);
        if (!B) throw Error("no such Type or Enum '" + Q + "' in " + this);
        return B
    };
    G7.prototype.lookupService = function(Q) {
        var B = this.lookup(Q, [wVA]);
        if (!B) throw Error("no such Service '" + Q + "' in " + this);
        return B
    };
    G7._configure = function(A, Q, B) {
        Y9A = A, wVA = Q, J9A = B
    }
});
