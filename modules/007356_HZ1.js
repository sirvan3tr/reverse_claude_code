var HZ1 = U(($CZ, Kz2) => {
    Kz2.exports = HL;
    var im = qVA();
    ((HL.prototype = Object.create(im.prototype)).constructor = HL).className = "Service";
    var RI0 = VZ1(),
        aSA = XD(),
        TU5 = zX0();

    function HL(A, Q) {
        im.call(this, A, Q), this.methods = {}, this._methodsArray = null
    }
    HL.fromJSON = function(Q, B) {
        var G = new HL(Q, B.options);
        if (B.methods)
            for (var Z = Object.keys(B.methods), Y = 0; Y < Z.length; ++Y) G.add(RI0.fromJSON(Z[Y], B.methods[Z[Y]]));
        if (B.nested) G.addJSON(B.nested);
        if (B.edition) G._edition = B.edition;
        return G.comment = B.comment, G._defaultEdition = "proto3", G
    };
    HL.prototype.toJSON = function(Q) {
        var B = im.prototype.toJSON.call(this, Q),
            G = Q ? Boolean(Q.keepComments) : !1;
        return aSA.toObject(["edition", this._editionToJSON(), "options", B && B.options || void 0, "methods", im.arrayToJSON(this.methodsArray, Q) || {}, "nested", B && B.nested || void 0, "comment", G ? this.comment : void 0])
    };
    Object.defineProperty(HL.prototype, "methodsArray", {
        get: function() {
            return this._methodsArray || (this._methodsArray = aSA.toArray(this.methods))
        }
    });

    function Wz2(A) {
        return A._methodsArray = null, A
    }
    HL.prototype.get = function(Q) {
        return this.methods[Q] || im.prototype.get.call(this, Q)
    };
    HL.prototype.resolveAll = function() {
        if (!this._needsRecursiveResolve) return this;
        im.prototype.resolve.call(this);
        var Q = this.methodsArray;
        for (var B = 0; B < Q.length; ++B) Q[B].resolve();
        return this
    };
    HL.prototype._resolveFeaturesRecursive = function(Q) {
        if (!this._needsRecursiveFeatureResolution) return this;
        return Q = this._edition || Q, im.prototype._resolveFeaturesRecursive.call(this, Q), this.methodsArray.forEach((B) => {
            B._resolveFeaturesRecursive(Q)
        }), this
    };
    HL.prototype.add = function(Q) {
        if (this.get(Q.name)) throw Error("duplicate name '" + Q.name + "' in " + this);
        if (Q instanceof RI0) return this.methods[Q.name] = Q, Q.parent = this, Wz2(this);
        return im.prototype.add.call(this, Q)
    };
    HL.prototype.remove = function(Q) {
        if (Q instanceof RI0) {
            if (this.methods[Q.name] !== Q) throw Error(Q + " is not a member of " + this);
            return delete this.methods[Q.name], Q.parent = null, Wz2(this)
        }
        return im.prototype.remove.call(this, Q)
    };
    HL.prototype.create = function(Q, B, G) {
        var Z = new TU5.Service(Q, B, G);
        for (var Y = 0, J; Y < this.methodsArray.length; ++Y) {
            var X = aSA.lcFirst((J = this._methodsArray[Y]).resolve().name).replace(/[^$\w_]/g, "");
            Z[X] = aSA.codegen(["r", "c"], aSA.isReserved(X) ? X + "_" : X)("return this.rpcCall(m,q,s,r,c)")({
                m: J,
                q: J.resolvedRequestType.ctor,
                s: J.resolvedResponseType.ctor
            })
        }
        return Z
    }
});
