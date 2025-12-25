var zZ1 = U((OCZ, Uz2) => {
    Uz2.exports = AY;
    var eR = qVA();
    ((AY.prototype = Object.create(eR.prototype)).constructor = AY).className = "Type";
    var gU5 = cP(),
        fI0 = X9A(),
        FZ1 = ao(),
        uU5 = KZ1(),
        mU5 = HZ1(),
        kI0 = DZ1(),
        bI0 = yG1(),
        dU5 = SG1(),
        $z = XD(),
        pU5 = hI0(),
        cU5 = _I0(),
        lU5 = PI0(),
        $z2 = yI0(),
        iU5 = vI0();

    function AY(A, Q) {
        eR.call(this, A, Q), this.fields = {}, this.oneofs = void 0, this.extensions = void 0, this.reserved = void 0, this.group = void 0, this._fieldsById = null, this._fieldsArray = null, this._oneofsArray = null, this._ctor = null
    }
    Object.defineProperties(AY.prototype, {
        fieldsById: {
            get: function() {
                if (this._fieldsById) return this._fieldsById;
                this._fieldsById = {};
                for (var A = Object.keys(this.fields), Q = 0; Q < A.length; ++Q) {
                    var B = this.fields[A[Q]],
                        G = B.id;
                    if (this._fieldsById[G]) throw Error("duplicate id " + G + " in " + this);
                    this._fieldsById[G] = B
                }
                return this._fieldsById
            }
        },
        fieldsArray: {
            get: function() {
                return this._fieldsArray || (this._fieldsArray = $z.toArray(this.fields))
            }
        },
        oneofsArray: {
            get: function() {
                return this._oneofsArray || (this._oneofsArray = $z.toArray(this.oneofs))
            }
        },
        ctor: {
            get: function() {
                return this._ctor || (this.ctor = AY.generateConstructor(this)())
            },
            set: function(A) {
                var Q = A.prototype;
                if (!(Q instanceof kI0))(A.prototype = new kI0).constructor = A, $z.merge(A.prototype, Q);
                A.$type = A.prototype.$type = this, $z.merge(A, kI0, !0), this._ctor = A;
                var B = 0;
                for (; B < this.fieldsArray.length; ++B) this._fieldsArray[B].resolve();
                var G = {};
                for (B = 0; B < this.oneofsArray.length; ++B) G[this._oneofsArray[B].resolve().name] = {
                    get: $z.oneOfGetter(this._oneofsArray[B].oneof),
                    set: $z.oneOfSetter(this._oneofsArray[B].oneof)
                };
                if (B) Object.defineProperties(A.prototype, G)
            }
        }
    });
    AY.generateConstructor = function(Q) {
        var B = $z.codegen(["p"], Q.name);
        for (var G = 0, Z; G < Q.fieldsArray.length; ++G)
            if ((Z = Q._fieldsArray[G]).map) B("this%s={}", $z.safeProp(Z.name));
            else if (Z.repeated) B("this%s=[]", $z.safeProp(Z.name));
        return B("if(p)for(var ks=Object.keys(p),i=0;i<ks.length;++i)if(p[ks[i]]!=null)")("this[ks[i]]=p[ks[i]]")
    };

    function EZ1(A) {
        return A._fieldsById = A._fieldsArray = A._oneofsArray = null, delete A.encode, delete A.decode, delete A.verify, A
    }
    AY.fromJSON = function(Q, B) {
        var G = new AY(Q, B.options);
        G.extensions = B.extensions, G.reserved = B.reserved;
        var Z = Object.keys(B.fields),
            Y = 0;
        for (; Y < Z.length; ++Y) G.add((typeof B.fields[Z[Y]].keyType < "u" ? uU5.fromJSON : FZ1.fromJSON)(Z[Y], B.fields[Z[Y]]));
        if (B.oneofs)
            for (Z = Object.keys(B.oneofs), Y = 0; Y < Z.length; ++Y) G.add(fI0.fromJSON(Z[Y], B.oneofs[Z[Y]]));
        if (B.nested)
            for (Z = Object.keys(B.nested), Y = 0; Y < Z.length; ++Y) {
                var J = B.nested[Z[Y]];
                G.add((J.id !== void 0 ? FZ1.fromJSON : J.fields !== void 0 ? AY.fromJSON : J.values !== void 0 ? gU5.fromJSON : J.methods !== void 0 ? mU5.fromJSON : eR.fromJSON)(Z[Y], J))
            }
        if (B.extensions && B.extensions.length) G.extensions = B.extensions;
        if (B.reserved && B.reserved.length) G.reserved = B.reserved;
        if (B.group) G.group = !0;
        if (B.comment) G.comment = B.comment;
        if (B.edition) G._edition = B.edition;
        return G._defaultEdition = "proto3", G
    };
    AY.prototype.toJSON = function(Q) {
        var B = eR.prototype.toJSON.call(this, Q),
            G = Q ? Boolean(Q.keepComments) : !1;
        return $z.toObject(["edition", this._editionToJSON(), "options", B && B.options || void 0, "oneofs", eR.arrayToJSON(this.oneofsArray, Q), "fields", eR.arrayToJSON(this.fieldsArray.filter(function(Z) {
            return !Z.declaringField
        }), Q) || {}, "extensions", this.extensions && this.extensions.length ? this.extensions : void 0, "reserved", this.reserved && this.reserved.length ? this.reserved : void 0, "group", this.group || void 0, "nested", B && B.nested || void 0, "comment", G ? this.comment : void 0])
    };
    AY.prototype.resolveAll = function() {
        if (!this._needsRecursiveResolve) return this;
        eR.prototype.resolveAll.call(this);
        var Q = this.oneofsArray;
        G = 0;
        while (G < Q.length) Q[G++].resolve();
        var B = this.fieldsArray,
            G = 0;
        while (G < B.length) B[G++].resolve();
        return this
    };
    AY.prototype._resolveFeaturesRecursive = function(Q) {
        if (!this._needsRecursiveFeatureResolution) return this;
        return Q = this._edition || Q, eR.prototype._resolveFeaturesRecursive.call(this, Q), this.oneofsArray.forEach((B) => {
            B._resolveFeatures(Q)
        }), this.fieldsArray.forEach((B) => {
            B._resolveFeatures(Q)
        }), this
    };
    AY.prototype.get = function(Q) {
        return this.fields[Q] || this.oneofs && this.oneofs[Q] || this.nested && this.nested[Q] || null
    };
    AY.prototype.add = function(Q) {
        if (this.get(Q.name)) throw Error("duplicate name '" + Q.name + "' in " + this);
        if (Q instanceof FZ1 && Q.extend === void 0) {
            if (this._fieldsById ? this._fieldsById[Q.id] : this.fieldsById[Q.id]) throw Error("duplicate id " + Q.id + " in " + this);
            if (this.isReservedId(Q.id)) throw Error("id " + Q.id + " is reserved in " + this);
            if (this.isReservedName(Q.name)) throw Error("name '" + Q.name + "' is reserved in " + this);
            if (Q.parent) Q.parent.remove(Q);
            return this.fields[Q.name] = Q, Q.message = this, Q.onAdd(this), EZ1(this)
        }
        if (Q instanceof fI0) {
            if (!this.oneofs) this.oneofs = {};
            return this.oneofs[Q.name] = Q, Q.onAdd(this), EZ1(this)
        }
        return eR.prototype.add.call(this, Q)
    };
    AY.prototype.remove = function(Q) {
        if (Q instanceof FZ1 && Q.extend === void 0) {
            if (!this.fields || this.fields[Q.name] !== Q) throw Error(Q + " is not a member of " + this);
            return delete this.fields[Q.name], Q.parent = null, Q.onRemove(this), EZ1(this)
        }
        if (Q instanceof fI0) {
            if (!this.oneofs || this.oneofs[Q.name] !== Q) throw Error(Q + " is not a member of " + this);
            return delete this.oneofs[Q.name], Q.parent = null, Q.onRemove(this), EZ1(this)
        }
        return eR.prototype.remove.call(this, Q)
    };
    AY.prototype.isReservedId = function(Q) {
        return eR.isReservedId(this.reserved, Q)
    };
    AY.prototype.isReservedName = function(Q) {
        return eR.isReservedName(this.reserved, Q)
    };
    AY.prototype.create = function(Q) {
        return new this.ctor(Q)
    };
    AY.prototype.setup = function() {
        var Q = this.fullName,
            B = [];
        for (var G = 0; G < this.fieldsArray.length; ++G) B.push(this._fieldsArray[G].resolve().resolvedType);
        this.encode = pU5(this)({
            Writer: dU5,
            types: B,
            util: $z
        }), this.decode = cU5(this)({
            Reader: bI0,
            types: B,
            util: $z
        }), this.verify = lU5(this)({
            types: B,
            util: $z
        }), this.fromObject = $z2.fromObject(this)({
            types: B,
            util: $z
        }), this.toObject = $z2.toObject(this)({
            types: B,
            util: $z
        });
        var Z = iU5[Q];
        if (Z) {
            var Y = Object.create(this);
            Y.fromObject = this.fromObject, this.fromObject = Z.fromObject.bind(Y), Y.toObject = this.toObject, this.toObject = Z.toObject.bind(Y)
        }
        return this
    };
    AY.prototype.encode = function(Q, B) {
        return this.setup().encode(Q, B)
    };
    AY.prototype.encodeDelimited = function(Q, B) {
        return this.encode(Q, B && B.len ? B.fork() : B).ldelim()
    };
    AY.prototype.decode = function(Q, B) {
        return this.setup().decode(Q, B)
    };
    AY.prototype.decodeDelimited = function(Q) {
        if (!(Q instanceof bI0)) Q = bI0.create(Q);
        return this.decode(Q, Q.uint32())
    };
    AY.prototype.verify = function(Q) {
        return this.setup().verify(Q)
    };
    AY.prototype.fromObject = function(Q) {
        return this.setup().fromObject(Q)
    };
    AY.prototype.toObject = function(Q, B) {
        return this.setup().toObject(Q, B)
    };
    AY.d = function(Q) {
        return function(G) {
            $z.decorateType(G, Q)
        }
    }
});
