var uI2 = U((hI2) => {
    Object.defineProperty(hI2, "__esModule", {
        value: !0
    });
    hI2.MetricStorageRegistry = void 0;
    var oK5 = RSA(),
        fI2 = y9(),
        NG1 = bI2();
    class lJ0 {
        _sharedRegistry = new Map;
        _perCollectorRegistry = new Map;
        static create() {
            return new lJ0
        }
        getStorages(A) {
            let Q = [];
            for (let G of this._sharedRegistry.values()) Q = Q.concat(G);
            let B = this._perCollectorRegistry.get(A);
            if (B != null)
                for (let G of B.values()) Q = Q.concat(G);
            return Q
        }
        register(A) {
            this._registerStorage(A, this._sharedRegistry)
        }
        registerForCollector(A, Q) {
            let B = this._perCollectorRegistry.get(A);
            if (B == null) B = new Map, this._perCollectorRegistry.set(A, B);
            this._registerStorage(Q, B)
        }
        findOrUpdateCompatibleStorage(A) {
            let Q = this._sharedRegistry.get(A.name);
            if (Q === void 0) return null;
            return this._findOrUpdateCompatibleStorage(A, Q)
        }
        findOrUpdateCompatibleCollectorStorage(A, Q) {
            let B = this._perCollectorRegistry.get(A);
            if (B === void 0) return null;
            let G = B.get(Q.name);
            if (G === void 0) return null;
            return this._findOrUpdateCompatibleStorage(Q, G)
        }
        _registerStorage(A, Q) {
            let B = A.getInstrumentDescriptor(),
                G = Q.get(B.name);
            if (G === void 0) {
                Q.set(B.name, [A]);
                return
            }
            G.push(A)
        }
        _findOrUpdateCompatibleStorage(A, Q) {
            let B = null;
            for (let G of Q) {
                let Z = G.getInstrumentDescriptor();
                if ((0, oK5.isDescriptorCompatibleWith)(Z, A)) {
                    if (Z.description !== A.description) {
                        if (A.description.length > Z.description.length) G.updateDescription(A.description);
                        fI2.diag.warn("A view or instrument with the name ", A.name, ` has already been registered, but has a different description and is incompatible with another registered view.
`, `Details:
`, (0, NG1.getIncompatibilityDetails)(Z, A), `The longer description will be used.
To resolve the conflict:`, (0, NG1.getConflictResolutionRecipe)(Z, A))
                    }
                    B = G
                } else fI2.diag.warn("A view or instrument with the name ", A.name, ` has already been registered and is incompatible with another registered view.
`, `Details:
`, (0, NG1.getIncompatibilityDetails)(Z, A), `To resolve the conflict:
`, (0, NG1.getConflictResolutionRecipe)(Z, A))
            }
            return B
        }
    }
    hI2.MetricStorageRegistry = lJ0
});
