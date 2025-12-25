var kK0 = U((pN2) => {
    Object.defineProperty(pN2, "__esModule", {
        value: !0
    });
    pN2.ParentBasedSampler = void 0;
    var UY1 = y9(),
        pj5 = O3(),
        mN2 = CY1(),
        vK0 = $Y1();
    class dN2 {
        _root;
        _remoteParentSampled;
        _remoteParentNotSampled;
        _localParentSampled;
        _localParentNotSampled;
        constructor(A) {
            if (this._root = A.root, !this._root)(0, pj5.globalErrorHandler)(Error("ParentBasedSampler must have a root sampler configured")), this._root = new vK0.AlwaysOnSampler;
            this._remoteParentSampled = A.remoteParentSampled ?? new vK0.AlwaysOnSampler, this._remoteParentNotSampled = A.remoteParentNotSampled ?? new mN2.AlwaysOffSampler, this._localParentSampled = A.localParentSampled ?? new vK0.AlwaysOnSampler, this._localParentNotSampled = A.localParentNotSampled ?? new mN2.AlwaysOffSampler
        }
        shouldSample(A, Q, B, G, Z, Y) {
            let J = UY1.trace.getSpanContext(A);
            if (!J || !(0, UY1.isSpanContextValid)(J)) return this._root.shouldSample(A, Q, B, G, Z, Y);
            if (J.isRemote) {
                if (J.traceFlags & UY1.TraceFlags.SAMPLED) return this._remoteParentSampled.shouldSample(A, Q, B, G, Z, Y);
                return this._remoteParentNotSampled.shouldSample(A, Q, B, G, Z, Y)
            }
            if (J.traceFlags & UY1.TraceFlags.SAMPLED) return this._localParentSampled.shouldSample(A, Q, B, G, Z, Y);
            return this._localParentNotSampled.shouldSample(A, Q, B, G, Z, Y)
        }
        toString() {
            return `ParentBased{root=${this._root.toString()}, remoteParentSampled=${this._remoteParentSampled.toString()}, remoteParentNotSampled=${this._remoteParentNotSampled.toString()}, localParentSampled=${this._localParentSampled.toString()}, localParentNotSampled=${this._localParentNotSampled.toString()}}`
        }
    }
    pN2.ParentBasedSampler = dN2
});
