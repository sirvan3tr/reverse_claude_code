var nKQ = U((iKQ) => {
    Object.defineProperty(iKQ, "__esModule", {
        value: !0
    });
    var ee = Gl();
    class lKQ {
        constructor(A) {
            this._sdkKey = A, this._rawValues = null, this._values = null, this._source = "Uninitialized", this._lcut = 0, this._receivedAt = 0, this._bootstrapMetadata = null, this._warnings = new Set
        }
        reset() {
            this._values = null, this._rawValues = null, this._source = "Loading", this._lcut = 0, this._receivedAt = 0, this._bootstrapMetadata = null
        }
        finalize() {
            if (this._values) return;
            this._source = "NoValues"
        }
        getValues() {
            return this._rawValues ? (0, ee._typedJsonParse)(this._rawValues, "has_updates", "EvaluationStoreValues") : null
        }
        setValues(A, Q) {
            var B;
            if (!A) return !1;
            let G = (0, ee._typedJsonParse)(A.data, "has_updates", "EvaluationResponse");
            if (G == null) return !1;
            if (this._source = A.source, (G === null || G === void 0 ? void 0 : G.has_updates) !== !0) return !0;
            if (this._rawValues = A.data, this._lcut = G.time, this._receivedAt = A.receivedAt, this._values = G, this._bootstrapMetadata = this._extractBootstrapMetadata(A.source, G), A.source && G.user) this._setWarningState(Q, G);
            return ee.SDKFlags.setFlags(this._sdkKey, (B = G.sdk_flags) !== null && B !== void 0 ? B : {}), !0
        }
        getWarnings() {
            if (this._warnings.size === 0) return;
            return Array.from(this._warnings)
        }
        getGate(A) {
            var Q;
            return this._getDetailedStoreResult((Q = this._values) === null || Q === void 0 ? void 0 : Q.feature_gates, A)
        }
        getConfig(A) {
            var Q;
            return this._getDetailedStoreResult((Q = this._values) === null || Q === void 0 ? void 0 : Q.dynamic_configs, A)
        }
        getLayer(A) {
            var Q;
            return this._getDetailedStoreResult((Q = this._values) === null || Q === void 0 ? void 0 : Q.layer_configs, A)
        }
        getParamStore(A) {
            var Q;
            return this._getDetailedStoreResult((Q = this._values) === null || Q === void 0 ? void 0 : Q.param_stores, A)
        }
        getSource() {
            return this._source
        }
        getExposureMapping() {
            var A;
            return (A = this._values) === null || A === void 0 ? void 0 : A.exposures
        }
        _extractBootstrapMetadata(A, Q) {
            if (A !== "Bootstrap") return null;
            let B = {};
            if (Q.user) B.user = Q.user;
            if (Q.sdkInfo) B.generatorSDKInfo = Q.sdkInfo;
            return B.lcut = Q.time, B
        }
        _getDetailedStoreResult(A, Q) {
            let B = null;
            if (A) B = A[Q] ? A[Q] : A[(0, ee._DJB2)(Q)];
            return {
                result: B,
                details: this._getDetails(B == null)
            }
        }
        _setWarningState(A, Q) {
            var B;
            let G = ee.StableID.get(this._sdkKey);
            if (((B = A.customIDs) === null || B === void 0 ? void 0 : B.stableID) !== G) {
                this._warnings.add("StableIDMismatch");
                return
            }
            if ("user" in Q) {
                let Z = Q.user;
                if ((0, ee._getFullUserHash)(A) !== (0, ee._getFullUserHash)(Z)) this._warnings.add("PartialUserMatch")
            }
        }
        getCurrentSourceDetails() {
            if (this._source === "Uninitialized" || this._source === "NoValues") return {
                reason: this._source
            };
            let A = {
                reason: this._source,
                lcut: this._lcut,
                receivedAt: this._receivedAt
            };
            if (this._warnings.size > 0) A.warnings = Array.from(this._warnings);
            return A
        }
        _getDetails(A) {
            var Q, B;
            let G = this.getCurrentSourceDetails(),
                Z = G.reason,
                Y = (Q = G.warnings) !== null && Q !== void 0 ? Q : [];
            if (this._source === "Bootstrap" && Y.length > 0) Z = Z + Y[0];
            if (Z !== "Uninitialized" && Z !== "NoValues") Z = `${Z}:${A?"Unrecognized":"Recognized"}`;
            let J = this._source === "Bootstrap" ? (B = this._bootstrapMetadata) !== null && B !== void 0 ? B : void 0 : void 0;
            if (J) G.bootstrapMetadata = J;
            return Object.assign(Object.assign({}, G), {
                reason: Z
            })
        }
    }
    iKQ.default = lKQ
});
