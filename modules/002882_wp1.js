var wp1 = U((IGB) => {
    Object.defineProperty(IGB, "__esModule", {
        value: !0
    });
    IGB.defaultResource = IGB.emptyResource = IGB.resourceFromDetectedResource = IGB.resourceFromAttributes = void 0;
    var BNA = y9(),
        $p1 = O3(),
        k1A = S1A(),
        ni8 = Cp1(),
        QNA = JGB();
    class GNA {
        _rawAttributes;
        _asyncAttributesPending = !1;
        _schemaUrl;
        _memoizedAttributes;
        static FromAttributeList(A, Q) {
            let B = new GNA({}, Q);
            return B._rawAttributes = XGB(A), B._asyncAttributesPending = A.filter(([G, Z]) => (0, QNA.isPromiseLike)(Z)).length > 0, B
        }
        constructor(A, Q) {
            let B = A.attributes ?? {};
            this._rawAttributes = Object.entries(B).map(([G, Z]) => {
                if ((0, QNA.isPromiseLike)(Z)) this._asyncAttributesPending = !0;
                return [G, Z]
            }), this._rawAttributes = XGB(this._rawAttributes), this._schemaUrl = si8(Q?.schemaUrl)
        }
        get asyncAttributesPending() {
            return this._asyncAttributesPending
        }
        async waitForAsyncAttributes() {
            if (!this.asyncAttributesPending) return;
            for (let A = 0; A < this._rawAttributes.length; A++) {
                let [Q, B] = this._rawAttributes[A];
                this._rawAttributes[A] = [Q, (0, QNA.isPromiseLike)(B) ? await B : B]
            }
            this._asyncAttributesPending = !1
        }
        get attributes() {
            if (this.asyncAttributesPending) BNA.diag.error("Accessing resource attributes before async attributes settled");
            if (this._memoizedAttributes) return this._memoizedAttributes;
            let A = {};
            for (let [Q, B] of this._rawAttributes) {
                if ((0, QNA.isPromiseLike)(B)) {
                    BNA.diag.debug(`Unsettled resource attribute ${Q} skipped`);
                    continue
                }
                if (B != null) A[Q] ??= B
            }
            if (!this._asyncAttributesPending) this._memoizedAttributes = A;
            return A
        }
        getRawAttributes() {
            return this._rawAttributes
        }
        get schemaUrl() {
            return this._schemaUrl
        }
        merge(A) {
            if (A == null) return this;
            let Q = ti8(this, A),
                B = Q ? {
                    schemaUrl: Q
                } : void 0;
            return GNA.FromAttributeList([...A.getRawAttributes(), ...this.getRawAttributes()], B)
        }
    }

    function Up1(A, Q) {
        return GNA.FromAttributeList(Object.entries(A), Q)
    }
    IGB.resourceFromAttributes = Up1;

    function ai8(A, Q) {
        return new GNA(A, Q)
    }
    IGB.resourceFromDetectedResource = ai8;

    function oi8() {
        return Up1({})
    }
    IGB.emptyResource = oi8;

    function ri8() {
        return Up1({
            [k1A.ATTR_SERVICE_NAME]: (0, ni8.defaultServiceName)(),
            [k1A.ATTR_TELEMETRY_SDK_LANGUAGE]: $p1.SDK_INFO[k1A.ATTR_TELEMETRY_SDK_LANGUAGE],
            [k1A.ATTR_TELEMETRY_SDK_NAME]: $p1.SDK_INFO[k1A.ATTR_TELEMETRY_SDK_NAME],
            [k1A.ATTR_TELEMETRY_SDK_VERSION]: $p1.SDK_INFO[k1A.ATTR_TELEMETRY_SDK_VERSION]
        })
    }
    IGB.defaultResource = ri8;

    function XGB(A) {
        return A.map(([Q, B]) => {
            if ((0, QNA.isPromiseLike)(B)) return [Q, B.catch((G) => {
                BNA.diag.debug("promise rejection for resource attribute: %s - %s", Q, G);
                return
            })];
            return [Q, B]
        })
    }

    function si8(A) {
        if (typeof A === "string" || A === void 0) return A;
        BNA.diag.warn("Schema URL must be string or undefined, got %s. Schema URL will be ignored.", A);
        return
    }

    function ti8(A, Q) {
        let B = A?.schemaUrl,
            G = Q?.schemaUrl,
            Z = B === void 0 || B === "",
            Y = G === void 0 || G === "";
        if (Z) return G;
        if (Y) return B;
        if (B === G) return B;
        BNA.diag.warn('Schema URL merge conflict: old resource has "%s", updating resource has "%s". Resulting resource will have undefined Schema URL.', B, G);
        return
    }
});
