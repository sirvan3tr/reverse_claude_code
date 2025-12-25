var cI2 = U((dI2) => {
    Object.defineProperty(dI2, "__esModule", {
        value: !0
    });
    dI2.MultiMetricStorage = void 0;
    class mI2 {
        _backingStorages;
        constructor(A) {
            this._backingStorages = A
        }
        record(A, Q, B, G) {
            this._backingStorages.forEach((Z) => {
                Z.record(A, Q, B, G)
            })
        }
    }
    dI2.MultiMetricStorage = mI2
});
