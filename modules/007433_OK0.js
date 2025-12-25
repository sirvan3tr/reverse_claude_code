var OK0 = U((eq2) => {
    Object.defineProperty(eq2, "__esModule", {
        value: !0
    });
    eq2.PrometheusSerializer = void 0;
    var Jj5 = y9(),
        z9A = fo(),
        rq2 = O3();

    function EY1(A) {
        return A.replace(/\\/g, "\\\\").replace(/\n/g, "\\n")
    }

    function sq2(A = "") {
        if (typeof A !== "string") A = JSON.stringify(A);
        return EY1(A).replace(/"/g, "\\\"")
    }
    var Xj5 = /[^a-z0-9_]/gi,
        Ij5 = /_{2,}/g;

    function LK0(A) {
        return A.replace(Xj5, "_").replace(Ij5, "_")
    }

    function NK0(A, Q) {
        if (!A.endsWith("_total") && Q.dataPointType === z9A.DataPointType.SUM && Q.isMonotonic) A = A + "_total";
        return A
    }

    function Wj5(A) {
        if (A === 1 / 0) return "+Inf";
        else if (A === -1 / 0) return "-Inf";
        else return `${A}`
    }

    function Kj5(A) {
        switch (A.dataPointType) {
            case z9A.DataPointType.SUM:
                if (A.isMonotonic) return "counter";
                return "gauge";
            case z9A.DataPointType.GAUGE:
                return "gauge";
            case z9A.DataPointType.HISTOGRAM:
                return "histogram";
            default:
                return "untyped"
        }
    }

    function FY1(A, Q, B, G, Z) {
        let Y = !1,
            J = "";
        for (let [X, I] of Object.entries(Q)) {
            let W = LK0(X);
            Y = !0, J += `${J.length>0?",":""}${W}="${sq2(I)}"`
        }
        if (Z)
            for (let [X, I] of Object.entries(Z)) {
                let W = LK0(X);
                Y = !0, J += `${J.length>0?",":""}${W}="${sq2(I)}"`
            }
        if (Y) A += `{${J}}`;
        return `${A} ${Wj5(B)}${G!==void 0?" "+String(G):""}
`
    }
    var Vj5 = "# no registered metrics";
    class tq2 {
        _prefix;
        _appendTimestamp;
        _additionalAttributes;
        _withResourceConstantLabels;
        _withoutTargetInfo;
        constructor(A, Q = !1, B, G) {
            if (A) this._prefix = A + "_";
            this._appendTimestamp = Q, this._withResourceConstantLabels = B, this._withoutTargetInfo = !!G
        }
        serialize(A) {
            let Q = "";
            this._additionalAttributes = this._filterResourceConstantLabels(A.resource.attributes, this._withResourceConstantLabels);
            for (let B of A.scopeMetrics) Q += this._serializeScopeMetrics(B);
            if (Q === "") Q += Vj5;
            return this._serializeResource(A.resource) + Q
        }
        _filterResourceConstantLabels(A, Q) {
            if (Q) {
                let B = {};
                for (let [G, Z] of Object.entries(A))
                    if (G.match(Q)) B[G] = Z;
                return B
            }
            return
        }
        _serializeScopeMetrics(A) {
            let Q = "";
            for (let B of A.metrics) Q += this._serializeMetricData(B) + `
`;
            return Q
        }
        _serializeMetricData(A) {
            let Q = LK0(EY1(A.descriptor.name));
            if (this._prefix) Q = `${this._prefix}${Q}`;
            let B = A.dataPointType;
            Q = NK0(Q, A);
            let G = `# HELP ${Q} ${EY1(A.descriptor.description||"description missing")}`,
                Z = A.descriptor.unit ? `
# UNIT ${Q} ${EY1(A.descriptor.unit)}` : "",
                Y = `# TYPE ${Q} ${Kj5(A)}`,
                J = "";
            switch (B) {
                case z9A.DataPointType.SUM:
                case z9A.DataPointType.GAUGE: {
                    J = A.dataPoints.map((X) => this._serializeSingularDataPoint(Q, A, X)).join("");
                    break
                }
                case z9A.DataPointType.HISTOGRAM: {
                    J = A.dataPoints.map((X) => this._serializeHistogramDataPoint(Q, A, X)).join("");
                    break
                }
                default:
                    Jj5.diag.error(`Unrecognizable DataPointType: ${B} for metric "${Q}"`)
            }
            return `${G}${Z}
${Y}
${J}`.trim()
        }
        _serializeSingularDataPoint(A, Q, B) {
            let G = "";
            A = NK0(A, Q);
            let {
                value: Z,
                attributes: Y
            } = B, J = (0, rq2.hrTimeToMilliseconds)(B.endTime);
            return G += FY1(A, Y, Z, this._appendTimestamp ? J : void 0, this._additionalAttributes), G
        }
        _serializeHistogramDataPoint(A, Q, B) {
            let G = "";
            A = NK0(A, Q);
            let {
                attributes: Z,
                value: Y
            } = B, J = (0, rq2.hrTimeToMilliseconds)(B.endTime);
            for (let K of ["count", "sum"]) {
                let V = Y[K];
                if (V != null) G += FY1(A + "_" + K, Z, V, this._appendTimestamp ? J : void 0, this._additionalAttributes)
            }
            let X = 0,
                I = Y.buckets.counts.entries(),
                W = !1;
            for (let [K, V] of I) {
                X += V;
                let H = Y.buckets.boundaries[K];
                if (H === void 0 && W) break;
                if (H === 1 / 0) W = !0;
                G += FY1(A + "_bucket", Z, X, this._appendTimestamp ? J : void 0, Object.assign({}, this._additionalAttributes ?? {}, {
                    le: H === void 0 || H === 1 / 0 ? "+Inf" : String(H)
                }))
            }
            return G
        }
        _serializeResource(A) {
            if (this._withoutTargetInfo === !0) return "";
            let Q = "target_info",
                B = `# HELP ${Q} Target metadata`,
                G = `# TYPE ${Q} gauge`,
                Z = FY1(Q, A.attributes, 1).trim();
            return `${B}
${G}
${Z}
`
        }
    }
    eq2.PrometheusSerializer = tq2
});
