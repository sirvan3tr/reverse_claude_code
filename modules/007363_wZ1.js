var wZ1 = U((MCZ, Nz2) => {
    Nz2.exports = DL;
    var UZ1 = qVA();
    ((DL.prototype = Object.create(UZ1.prototype)).constructor = DL).className = "Root";
    var CZ1 = ao(),
        gI0 = cP(),
        nU5 = X9A(),
        ro = XD(),
        uI0, mI0, rSA;

    function DL(A) {
        UZ1.call(this, "", A), this.deferred = [], this.files = [], this._edition = "proto2", this._fullyQualifiedObjects = {}
    }
    DL.fromJSON = function(Q, B) {
        if (!B) B = new DL;
        if (Q.options) B.setOptions(Q.options);
        return B.addJSON(Q.nested).resolveAll()
    };
    DL.prototype.resolvePath = ro.path.resolve;
    DL.prototype.fetch = ro.fetch;

    function qz2() {}
    DL.prototype.load = function A(Q, B, G) {
        if (typeof B === "function") G = B, B = void 0;
        var Z = this;
        if (!G) return ro.asPromise(A, Z, Q, B);
        var Y = G === qz2;

        function J(D, F) {
            if (!G) return;
            if (Y) throw D;
            if (F) F.resolveAll();
            var E = G;
            G = null, E(D, F)
        }

        function X(D) {
            var F = D.lastIndexOf("google/protobuf/");
            if (F > -1) {
                var E = D.substring(F);
                if (E in rSA) return E
            }
            return null
        }

        function I(D, F) {
            try {
                if (ro.isString(F) && F.charAt(0) === "{") F = JSON.parse(F);
                if (!ro.isString(F)) Z.setOptions(F.options).addJSON(F.nested);
                else {
                    mI0.filename = D;
                    var E = mI0(F, Z, B),
                        z, $ = 0;
                    if (E.imports) {
                        for (; $ < E.imports.length; ++$)
                            if (z = X(E.imports[$]) || Z.resolvePath(D, E.imports[$])) W(z)
                    }
                    if (E.weakImports) {
                        for ($ = 0; $ < E.weakImports.length; ++$)
                            if (z = X(E.weakImports[$]) || Z.resolvePath(D, E.weakImports[$])) W(z, !0)
                    }
                }
            } catch (L) {
                J(L)
            }
            if (!Y && !K) J(null, Z)
        }

        function W(D, F) {
            if (D = X(D) || D, Z.files.indexOf(D) > -1) return;
            if (Z.files.push(D), D in rSA) {
                if (Y) I(D, rSA[D]);
                else ++K, setTimeout(function() {
                    --K, I(D, rSA[D])
                });
                return
            }
            if (Y) {
                var E;
                try {
                    E = ro.fs.readFileSync(D).toString("utf8")
                } catch (z) {
                    if (!F) J(z);
                    return
                }
                I(D, E)
            } else ++K, Z.fetch(D, function(z, $) {
                if (--K, !G) return;
                if (z) {
                    if (!F) J(z);
                    else if (!K) J(null, Z);
                    return
                }
                I(D, $)
            })
        }
        var K = 0;
        if (ro.isString(Q)) Q = [Q];
        for (var V = 0, H; V < Q.length; ++V)
            if (H = Z.resolvePath("", Q[V])) W(H);
        if (Y) return Z.resolveAll(), Z;
        if (!K) J(null, Z);
        return Z
    };
    DL.prototype.loadSync = function(Q, B) {
        if (!ro.isNode) throw Error("not supported");
        return this.load(Q, B, qz2)
    };
    DL.prototype.resolveAll = function() {
        if (!this._needsRecursiveResolve) return this;
        if (this.deferred.length) throw Error("unresolvable extensions: " + this.deferred.map(function(Q) {
            return "'extend " + Q.extend + "' in " + Q.parent.fullName
        }).join(", "));
        return UZ1.prototype.resolveAll.call(this)
    };
    var $Z1 = /^[A-Z]/;

    function wz2(A, Q) {
        var B = Q.parent.lookup(Q.extend);
        if (B) {
            var G = new CZ1(Q.fullName, Q.id, Q.type, Q.rule, void 0, Q.options);
            if (B.get(G.name)) return !0;
            return G.declaringField = Q, Q.extensionField = G, B.add(G), !0
        }
        return !1
    }
    DL.prototype._handleAdd = function(Q) {
        if (Q instanceof CZ1) {
            if (Q.extend !== void 0 && !Q.extensionField) {
                if (!wz2(this, Q)) this.deferred.push(Q)
            }
        } else if (Q instanceof gI0) {
            if ($Z1.test(Q.name)) Q.parent[Q.name] = Q.values
        } else if (!(Q instanceof nU5)) {
            if (Q instanceof uI0)
                for (var B = 0; B < this.deferred.length;)
                    if (wz2(this, this.deferred[B])) this.deferred.splice(B, 1);
                    else ++B;
            for (var G = 0; G < Q.nestedArray.length; ++G) this._handleAdd(Q._nestedArray[G]);
            if ($Z1.test(Q.name)) Q.parent[Q.name] = Q
        }
        if (Q instanceof uI0 || Q instanceof gI0 || Q instanceof CZ1) this._fullyQualifiedObjects[Q.fullName] = Q
    };
    DL.prototype._handleRemove = function(Q) {
        if (Q instanceof CZ1) {
            if (Q.extend !== void 0)
                if (Q.extensionField) Q.extensionField.parent.remove(Q.extensionField), Q.extensionField = null;
                else {
                    var B = this.deferred.indexOf(Q);
                    if (B > -1) this.deferred.splice(B, 1)
                }
        } else if (Q instanceof gI0) {
            if ($Z1.test(Q.name)) delete Q.parent[Q.name]
        } else if (Q instanceof UZ1) {
            for (var G = 0; G < Q.nestedArray.length; ++G) this._handleRemove(Q._nestedArray[G]);
            if ($Z1.test(Q.name)) delete Q.parent[Q.name]
        }
        delete this._fullyQualifiedObjects[Q.fullName]
    };
    DL._configure = function(A, Q, B) {
        uI0 = A, mI0 = Q, rSA = B
    }
});
