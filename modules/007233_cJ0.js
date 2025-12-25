var cJ0 = U((OI2) => {
    Object.defineProperty(OI2, "__esModule", {
        value: !0
    });
    OI2.TemporalMetricProcessor = void 0;
    var kK5 = VG1(),
        bK5 = _SA();
    class jSA {
        _aggregator;
        _unreportedAccumulations = new Map;
        _reportHistory = new Map;
        constructor(A, Q) {
            this._aggregator = A, Q.forEach((B) => {
                this._unreportedAccumulations.set(B, [])
            })
        }
        buildMetrics(A, Q, B, G) {
            this._stashAccumulations(B);
            let Z = this._getMergedUnreportedAccumulations(A),
                Y = Z,
                J;
            if (this._reportHistory.has(A)) {
                let I = this._reportHistory.get(A),
                    W = I.collectionTime;
                if (J = I.aggregationTemporality, J === kK5.AggregationTemporality.CUMULATIVE) Y = jSA.merge(I.accumulations, Z, this._aggregator);
                else Y = jSA.calibrateStartTime(I.accumulations, Z, W)
            } else J = A.selectAggregationTemporality(Q.type);
            this._reportHistory.set(A, {
                accumulations: Y,
                collectionTime: G,
                aggregationTemporality: J
            });
            let X = fK5(Y);
            if (X.length === 0) return;
            return this._aggregator.toMetricData(Q, J, X, G)
        }
        _stashAccumulations(A) {
            let Q = this._unreportedAccumulations.keys();
            for (let B of Q) {
                let G = this._unreportedAccumulations.get(B);
                if (G === void 0) G = [], this._unreportedAccumulations.set(B, G);
                G.push(A)
            }
        }
        _getMergedUnreportedAccumulations(A) {
            let Q = new bK5.AttributeHashMap,
                B = this._unreportedAccumulations.get(A);
            if (this._unreportedAccumulations.set(A, []), B === void 0) return Q;
            for (let G of B) Q = jSA.merge(Q, G, this._aggregator);
            return Q
        }
        static merge(A, Q, B) {
            let G = A,
                Z = Q.entries(),
                Y = Z.next();
            while (Y.done !== !0) {
                let [J, X, I] = Y.value;
                if (A.has(J, I)) {
                    let W = A.get(J, I),
                        K = B.merge(W, X);
                    G.set(J, K, I)
                } else G.set(J, X, I);
                Y = Z.next()
            }
            return G
        }
        static calibrateStartTime(A, Q, B) {
            for (let [G, Z] of A.keys()) Q.get(G, Z)?.setStartTime(B);
            return Q
        }
    }
    OI2.TemporalMetricProcessor = jSA;

    function fK5(A) {
        return Array.from(A.entries())
    }
});
