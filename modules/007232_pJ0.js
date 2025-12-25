var pJ0 = U((NI2) => {
    Object.defineProperty(NI2, "__esModule", {
        value: !0
    });
    NI2.DeltaMetricProcessor = void 0;
    var vK5 = fP(),
        dJ0 = _SA();
    class qI2 {
        _aggregator;
        _activeCollectionStorage = new dJ0.AttributeHashMap;
        _cumulativeMemoStorage = new dJ0.AttributeHashMap;
        _cardinalityLimit;
        _overflowAttributes = {
            "otel.metric.overflow": !0
        };
        _overflowHashCode;
        constructor(A, Q) {
            this._aggregator = A, this._cardinalityLimit = (Q ?? 2000) - 1, this._overflowHashCode = (0, vK5.hashAttributes)(this._overflowAttributes)
        }
        record(A, Q, B, G) {
            let Z = this._activeCollectionStorage.get(Q);
            if (!Z) {
                if (this._activeCollectionStorage.size >= this._cardinalityLimit) {
                    this._activeCollectionStorage.getOrDefault(this._overflowAttributes, () => this._aggregator.createAccumulation(G))?.record(A);
                    return
                }
                Z = this._aggregator.createAccumulation(G), this._activeCollectionStorage.set(Q, Z)
            }
            Z?.record(A)
        }
        batchCumulate(A, Q) {
            Array.from(A.entries()).forEach(([B, G, Z]) => {
                let Y = this._aggregator.createAccumulation(Q);
                Y?.record(G);
                let J = Y;
                if (this._cumulativeMemoStorage.has(B, Z)) {
                    let X = this._cumulativeMemoStorage.get(B, Z);
                    J = this._aggregator.diff(X, Y)
                } else if (this._cumulativeMemoStorage.size >= this._cardinalityLimit) {
                    if (B = this._overflowAttributes, Z = this._overflowHashCode, this._cumulativeMemoStorage.has(B, Z)) {
                        let X = this._cumulativeMemoStorage.get(B, Z);
                        J = this._aggregator.diff(X, Y)
                    }
                }
                if (this._activeCollectionStorage.has(B, Z)) {
                    let X = this._activeCollectionStorage.get(B, Z);
                    J = this._aggregator.merge(X, J)
                }
                this._cumulativeMemoStorage.set(B, Y, Z), this._activeCollectionStorage.set(B, J, Z)
            })
        }
        collect() {
            let A = this._activeCollectionStorage;
            return this._activeCollectionStorage = new dJ0.AttributeHashMap, A
        }
    }
    NI2.DeltaMetricProcessor = qI2
});
