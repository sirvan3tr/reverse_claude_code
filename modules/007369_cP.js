var cP = U((SCZ, yz2) => {
    yz2.exports = lP;
    var lI0 = oo();
    ((lP.prototype = Object.create(lI0.prototype)).constructor = lP).className = "Enum";
    var xz2 = qVA(),
        OZ1 = XD();

    function lP(A, Q, B, G, Z, Y) {
        if (lI0.call(this, A, B), Q && typeof Q !== "object") throw TypeError("values must be an object");
        if (this.valuesById = {}, this.values = Object.create(this.valuesById), this.comment = G, this.comments = Z || {}, this.valuesOptions = Y, this._valuesFeatures = {}, this.reserved = void 0, Q) {
            for (var J = Object.keys(Q), X = 0; X < J.length; ++X)
                if (typeof Q[J[X]] === "number") this.valuesById[this.values[J[X]] = Q[J[X]]] = J[X]
        }
    }
    lP.prototype._resolveFeatures = function(Q) {
        return Q = this._edition || Q, lI0.prototype._resolveFeatures.call(this, Q), Object.keys(this.values).forEach((B) => {
            var G = Object.assign({}, this._features);
            this._valuesFeatures[B] = Object.assign(G, this.valuesOptions && this.valuesOptions[B] && this.valuesOptions[B].features)
        }), this
    };
    lP.fromJSON = function(Q, B) {
        var G = new lP(Q, B.values, B.options, B.comment, B.comments);
        if (G.reserved = B.reserved, B.edition) G._edition = B.edition;
        return G._defaultEdition = "proto3", G
    };
    lP.prototype.toJSON = function(Q) {
        var B = Q ? Boolean(Q.keepComments) : !1;
        return OZ1.toObject(["edition", this._editionToJSON(), "options", this.options, "valuesOptions", this.valuesOptions, "values", this.values, "reserved", this.reserved && this.reserved.length ? this.reserved : void 0, "comment", B ? this.comment : void 0, "comments", B ? this.comments : void 0])
    };
    lP.prototype.add = function(Q, B, G, Z) {
        if (!OZ1.isString(Q)) throw TypeError("name must be a string");
        if (!OZ1.isInteger(B)) throw TypeError("id must be an integer");
        if (this.values[Q] !== void 0) throw Error("duplicate name '" + Q + "' in " + this);
        if (this.isReservedId(B)) throw Error("id " + B + " is reserved in " + this);
        if (this.isReservedName(Q)) throw Error("name '" + Q + "' is reserved in " + this);
        if (this.valuesById[B] !== void 0) {
            if (!(this.options && this.options.allow_alias)) throw Error("duplicate id " + B + " in " + this);
            this.values[Q] = B
        } else this.valuesById[this.values[Q] = B] = Q;
        if (Z) {
            if (this.valuesOptions === void 0) this.valuesOptions = {};
            this.valuesOptions[Q] = Z || null
        }
        return this.comments[Q] = G || null, this
    };
    lP.prototype.remove = function(Q) {
        if (!OZ1.isString(Q)) throw TypeError("name must be a string");
        var B = this.values[Q];
        if (B == null) throw Error("name '" + Q + "' does not exist in " + this);
        if (delete this.valuesById[B], delete this.values[Q], delete this.comments[Q], this.valuesOptions) delete this.valuesOptions[Q];
        return this
    };
    lP.prototype.isReservedId = function(Q) {
        return xz2.isReservedId(this.reserved, Q)
    };
    lP.prototype.isReservedName = function(Q) {
        return xz2.isReservedName(this.reserved, Q)
    }
});
