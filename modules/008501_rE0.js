var rE0 = U((up5) => {
    var bb2 = jI();
    up5.property = function(A) {
        if (Array.isArray(A.type)) {
            var Q = Object.create(null);
            A.type.forEach(function(Z) {
                Q[Z.value || Z] = Z.alias || Z
            });
            var B = A.missing;
            if (B === void 0) B = null;
            var G = A.invalid;
            if (G === void 0) G = B;
            return {
                get: function() {
                    var Z = this._getattr(A.name);
                    if (Z === null) return B;
                    if (Z = Q[Z.toLowerCase()], Z !== void 0) return Z;
                    if (G !== null) return G;
                    return Z
                },
                set: function(Z) {
                    this._setattr(A.name, Z)
                }
            }
        } else if (A.type === Boolean) return {
            get: function() {
                return this.hasAttribute(A.name)
            },
            set: function(Z) {
                if (Z) this._setattr(A.name, "");
                else this.removeAttribute(A.name)
            }
        };
        else if (A.type === Number || A.type === "long" || A.type === "unsigned long" || A.type === "limited unsigned long with fallback") return gp5(A);
        else if (!A.type || A.type === String) return {
            get: function() {
                return this._getattr(A.name) || ""
            },
            set: function(Z) {
                if (A.treatNullAsEmptyString && Z === null) Z = "";
                this._setattr(A.name, Z)
            }
        };
        else if (typeof A.type === "function") return A.type(A.name, A);
        throw Error("Invalid attribute definition")
    };

    function gp5(A) {
        var Q;
        if (typeof A.default === "function") Q = A.default;
        else if (typeof A.default === "number") Q = function() {
            return A.default
        };
        else Q = function() {
            bb2.assert(!1, typeof A.default)
        };
        var B = A.type === "unsigned long",
            G = A.type === "long",
            Z = A.type === "limited unsigned long with fallback",
            Y = A.min,
            J = A.max,
            X = A.setmin;
        if (Y === void 0) {
            if (B) Y = 0;
            if (G) Y = -2147483648;
            if (Z) Y = 1
        }
        if (J === void 0) {
            if (B || G || Z) J = 2147483647
        }
        return {
            get: function() {
                var I = this._getattr(A.name),
                    W = A.float ? parseFloat(I) : parseInt(I, 10);
                if (I === null || !isFinite(W) || Y !== void 0 && W < Y || J !== void 0 && W > J) return Q.call(this);
                if (B || G || Z) {
                    if (!/^[ \t\n\f\r]*[-+]?[0-9]/.test(I)) return Q.call(this);
                    W = W | 0
                }
                return W
            },
            set: function(I) {
                if (!A.float) I = Math.floor(I);
                if (X !== void 0 && I < X) bb2.IndexSizeError(A.name + " set to " + I);
                if (B) I = I < 0 || I > 2147483647 ? Q.call(this) : I | 0;
                else if (Z) I = I < 1 || I > 2147483647 ? Q.call(this) : I | 0;
                else if (G) I = I < -2147483648 || I > 2147483647 ? Q.call(this) : I | 0;
                this._setattr(A.name, String(I))
            }
        }
    }
    up5.registerChangeHandler = function(A, Q, B) {
        var G = A.prototype;
        if (!Object.prototype.hasOwnProperty.call(G, "_attributeChangeHandlers")) G._attributeChangeHandlers = Object.create(G._attributeChangeHandlers || null);
        G._attributeChangeHandlers[Q] = B
    }
});
