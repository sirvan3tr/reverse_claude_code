class eK0 {
    endpoint;
    timeout;
    pendingExports = [];
    isShutdown = !1;
    constructor(A = {}) {
        this.endpoint = "https://api.anthropic.com/api/claude_code/metrics", this.timeout = A.timeout || 5000
    }
    async export (A, Q) {
        if (this.isShutdown) {
            Q({
                code: $9A.ExportResultCode.FAILED,
                error: Error("Exporter has been shutdown")
            });
            return
        }
        let B = this.doExport(A, Q);
        this.pendingExports.push(B), B.finally(() => {
            let G = this.pendingExports.indexOf(B);
            if (G > -1) this.pendingExports.splice(G, 1)
        })
    }
    async doExport(A, Q) {
        try {
            if (!(uZ(!0) || q9())) {
                k("BigQuery metrics export: trust not established, skipping"), Q({
                    code: $9A.ExportResultCode.SUCCESS
                });
                return
            }
            if (!(await jY1()).enabled) {
                k("Metrics export disabled by organization setting"), Q({
                    code: $9A.ExportResultCode.SUCCESS
                });
                return
            }
            let Z = this.transformMetricsForInternal(A),
                Y = aY();
            if (Y.error) {
                k(`Metrics export failed: ${Y.error}`), Q({
                    code: $9A.ExportResultCode.FAILED,
                    error: Error(Y.error)
                });
                return
            }
            let J = {
                    "Content-Type": "application/json",
                    "User-Agent": ZW(),
                    ...Y.headers
                },
                X = await SQ.post(this.endpoint, Z, {
                    timeout: this.timeout,
                    headers: J
                });
            k("BigQuery metrics exported successfully"), k(`BigQuery API Response: ${JSON.stringify(X.data,null,2)}`), Q({
                code: $9A.ExportResultCode.SUCCESS
            })
        } catch (B) {
            k(`BigQuery metrics export failed: ${B instanceof Error?B.message:String(B)}`), t(B), Q({
                code: $9A.ExportResultCode.FAILED,
                error: B instanceof Error ? B : Error("Unknown export error")
            })
        }
    }
    transformMetricsForInternal(A) {
        let Q = A.resource.attributes,
            B = {
                "service.name": Q["service.name"] || "claude-code",
                "service.version": Q["service.version"] || "unknown",
                "os.type": Q["os.type"] || "unknown",
                "os.version": Q["os.version"] || "unknown",
                "host.arch": Q["host.arch"] || "unknown",
                "aggregation.temporality": this.selectAggregationTemporality() === tK0.AggregationTemporality.DELTA ? "delta" : "cumulative"
            };
        if (Q["wsl.version"]) B["wsl.version"] = Q["wsl.version"];
        if (zB()) {
            B["user.customer_type"] = "claude_ai";
            let Z = O6();
            if (Z) B["user.subscription_type"] = Z
        } else B["user.customer_type"] = "api";
        return {
            resource_attributes: B,
            metrics: A.scopeMetrics.flatMap((Z) => Z.metrics.map((Y) => ({
                name: Y.descriptor.name,
                description: Y.descriptor.description,
                unit: Y.descriptor.unit,
                data_points: this.extractDataPoints(Y)
            })))
        }
    }
    extractDataPoints(A) {
        return (A.dataPoints || []).filter((B) => typeof B.value === "number").map((B) => ({
            attributes: this.convertAttributes(B.attributes),
            value: B.value,
            timestamp: this.hrTimeToISOString(B.endTime || B.startTime || [Date.now() / 1000, 0])
        }))
    }
    async shutdown() {
        this.isShutdown = !0, await this.forceFlush(), k("BigQuery metrics exporter shutdown complete")
    }
    async forceFlush() {
        await Promise.all(this.pendingExports), k("BigQuery metrics exporter flush complete")
    }
    convertAttributes(A) {
        let Q = {};
        if (A) {
            for (let [B, G] of Object.entries(A))
                if (G !== void 0 && G !== null) Q[B] = String(G)
        }
        return Q
    }
    hrTimeToISOString(A) {
        let [Q, B] = A;
        return new Date(Q * 1000 + B / 1e6).toISOString()
    }
    selectAggregationTemporality() {
        return tK0.AggregationTemporality.DELTA
    }
}
