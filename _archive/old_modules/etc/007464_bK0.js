var bK0 = U((nN2) => {
    Object.defineProperty(nN2, "__esModule", {
        value: !0
    });
    nN2.TraceIdRatioBasedSampler = void 0;
    var cj5 = y9(),
        lN2 = SxA();
    class iN2 {
        _ratio;
        _upperBound;
        constructor(A = 0) {
            this._ratio = A, this._ratio = this._normalize(A), this._upperBound = Math.floor(this._ratio * 4294967295)
        }
        shouldSample(A, Q) {
            return {
                decision: (0, cj5.isValidTraceId)(Q) && this._accumulate(Q) < this._upperBound ? lN2.SamplingDecision.RECORD_AND_SAMPLED : lN2.SamplingDecision.NOT_RECORD
            }
        }
        toString() {
            return `TraceIdRatioBased{${this._ratio}}`
        }
        _normalize(A) {
            if (typeof A !== "number" || isNaN(A)) return 0;
            return A >= 1 ? 1 : A <= 0 ? 0 : A
        }
        _accumulate(A) {
            let Q = 0;
            for (let B = 0; B < A.length / 8; B++) {
                let G = B * 8,
                    Z = parseInt(A.slice(G, G + 8), 16);
                Q = (Q ^ Z) >>> 0
            }
            return Q
        }
    }
    nN2.TraceIdRatioBasedSampler = iN2
});
