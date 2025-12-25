var IQB = U((JQB) => {
    Object.defineProperty(JQB, "__esModule", {
        value: !0
    });
    JQB.AnchoredClock = void 0;
    class YQB {
        _monotonicClock;
        _epochMillis;
        _performanceMillis;
        constructor(A, Q) {
            this._monotonicClock = Q, this._epochMillis = A.now(), this._performanceMillis = Q.now()
        }
        now() {
            let A = this._monotonicClock.now() - this._performanceMillis;
            return this._epochMillis + A
        }
    }
    JQB.AnchoredClock = YQB
});
