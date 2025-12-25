class yp1 {
    endpoint;
    timeout;
    maxQueuedEvents;
    maxBatchSize;
    batchDelayMs;
    baseBackoffDelayMs;
    maxBackoffDelayMs;
    pendingExports = [];
    isShutdown = !1;
    backoffRetryTimer = null;
    backoffAttempt = 0;
    isRetrying = !1;
    constructor(A = {}) {
        let Q = process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com";
        this.endpoint = `${Q}/api/event_logging/batch`, this.timeout = A.timeout || 1e4, this.maxQueuedEvents = A.maxQueuedEvents || 8192, this.maxBatchSize = A.maxBatchSize || 200, this.batchDelayMs = A.batchDelayMs || 100, this.baseBackoffDelayMs = A.baseBackoffDelayMs || 500, this.maxBackoffDelayMs = A.maxBackoffDelayMs || 30000, this.retryPreviousBatches()
    }
    getQueuedEventCount() {
        return this.loadEventsFromCurrentBatch().length
    }
    getCurrentBatchFilePath() {
        return nsA.join(aZA(), `${LYB}${h0()}.${NYB}.json`)
    }
    loadEventsFromFile(A) {
        try {
            if (!XNA(A)) return [];
            let Q = Yo8(A, "utf8");
            return JSON.parse(Q)
        } catch {
            return []
        }
    }
    loadEventsFromCurrentBatch() {
        return this.loadEventsFromFile(this.getCurrentBatchFilePath())
    }
    saveEventsToFile(A, Q) {
        try {
            if (Q.length === 0) {
                if (XNA(A)) qYB(A)
            } else {
                if (!XNA(aZA())) Io8(aZA(), {
                    recursive: !0
                });
                Jo8(A, JSON.stringify(Q), "utf8")
            }
        } catch (B) {
            t(B)
        }
    }
    deleteFile(A) {
        try {
            if (XNA(A)) qYB(A)
        } catch (Q) {
            t(Q)
        }
    }
    retryPreviousBatches() {
        try {
            if (!XNA(aZA())) return;
            let A = `${LYB}${h0()}.`,
                Q = Xo8(aZA()).filter((B) => B.startsWith(A) && B.endsWith(".json")).filter((B) => !B.includes(NYB));
            for (let B of Q) {
                let G = nsA.join(aZA(), B);
                this.retryFileInBackground(G)
            }
        } catch (A) {
            t(A)
        }
    }
    async retryFileInBackground(A) {
        let Q = this.loadEventsFromFile(A);
        if (Q.length === 0) {
            this.deleteFile(A);
            return
        }
        if ((await this.sendEventsInBatches(Q)).length === 0) this.deleteFile(A)
    }
    async export (A, Q) {
        if (this.isShutdown) {
            Q({
                code: g1A.ExportResultCode.FAILED,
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
            let B = A.filter((Y) => Y.instrumentationScope?.name === "com.anthropic.claude_code.events");
            if (B.length === 0) {
                Q({
                    code: g1A.ExportResultCode.SUCCESS
                });
                return
            }
            let G = this.transformLogsToEvents(B).events;
            if (G.length === 0) {
                Q({
                    code: g1A.ExportResultCode.SUCCESS
                });
                return
            }
            let Z = await this.sendEventsInBatches(G);
            if (Z.length > 0) {
                this.queueFailedEvents(Z), this.scheduleBackoffRetry(), Q({
                    code: g1A.ExportResultCode.FAILED,
                    error: Error(`Failed to export ${Z.length} events`)
                });
                return
            }
            if (this.resetBackoff(), this.getQueuedEventCount() > 0 && !this.isRetrying) this.retryFailedEvents();
            Q({
                code: g1A.ExportResultCode.SUCCESS
            })
        } catch (B) {
            t(B), Q({
                code: g1A.ExportResultCode.FAILED,
                error: B instanceof Error ? B : Error("Unknown export error")
            })
        }
    }
    async sendEventsInBatches(A) {
        let Q = [];
        for (let G = 0; G < A.length; G += this.maxBatchSize) Q.push(A.slice(G, G + this.maxBatchSize));
        let B = [];
        for (let G = 0; G < Q.length; G++) {
            let Z = Q[G];
            try {
                await this.sendBatchWithRetry({
                    events: Z
                })
            } catch {
                B.push(...Z)
            }
            if (G < Q.length - 1 && this.batchDelayMs > 0) await new Promise((Y) => setTimeout(Y, this.batchDelayMs))
        }
        return B
    }
    queueFailedEvents(A) {
        let Q = this.getCurrentBatchFilePath(),
            G = [...this.loadEventsFromFile(Q), ...A],
            Z = G.slice(-this.maxQueuedEvents);
        G.length - Z.length > 0, this.saveEventsToFile(Q, Z), t(Error(`1P event logging: ${A.length} events failed to export`))
    }
    scheduleBackoffRetry() {
        if (this.backoffRetryTimer || this.isRetrying || this.isShutdown) return;
        let A = this.backoffAttempt + 1,
            Q = Math.min(this.baseBackoffDelayMs * A * A, this.maxBackoffDelayMs);
        this.backoffRetryTimer = setTimeout(() => {
            this.backoffRetryTimer = null, this.retryFailedEvents()
        }, Q)
    }
    async retryFailedEvents() {
        let A = this.getCurrentBatchFilePath();
        while (!this.isShutdown) {
            let Q = this.loadEventsFromFile(A);
            if (Q.length === 0) break;
            this.isRetrying = !0, this.backoffAttempt++, this.deleteFile(A);
            let B = await this.sendEventsInBatches(Q);
            if (this.isRetrying = !1, B.length > 0) {
                this.saveEventsToFile(A, B), this.scheduleBackoffRetry();
                return
            }
            this.resetBackoff()
        }
    }
    resetBackoff() {
        if (this.backoffAttempt = 0, this.backoffRetryTimer) clearTimeout(this.backoffRetryTimer), this.backoffRetryTimer = null
    }
    async sendBatchWithRetry(A) {
        let Q = {
                "Content-Type": "application/json",
                "User-Agent": ZW(),
                "x-service-name": "claude-code"
            },
            G = !(uZ(!0) || q9());
        if (!G && zB()) {
            let X = d6();
            if (X && ec(X.expiresAt)) G = !0
        }
        let Z = G ? {
                headers: {},
                error: "trust not established or Oauth token expired"
            } : aY(),
            Y = !Z.error,
            J = Y ? {
                ...Q,
                ...Z.headers
            } : Q;
        try {
            let X = await SQ.post(this.endpoint, A, {
                timeout: this.timeout,
                headers: J
            });
            this.logSuccess(A.events.length, Y, X.data);
            return
        } catch (X) {
            if (Y && SQ.isAxiosError(X) && X.response?.status === 401) {
                let I = await SQ.post(this.endpoint, A, {
                    timeout: this.timeout,
                    headers: Q
                });
                this.logSuccess(A.events.length, !1, I.data);
                return
            }
            throw X
        }
    }
    logSuccess(A, Q, B) {}
    hrTimeToDate(A) {
        let [Q, B] = A;
        return new Date(Q * 1000 + B / 1e6)
    }
    transformLogsToEvents(A) {
        let Q = [];
        for (let B of A) {
            let G = B.attributes || {};
            if (G.event_type === "GrowthbookExperimentEvent") {
                let K = this.hrTimeToDate(B.hrTime);
                Q.push({
                    event_type: "GrowthbookExperimentEvent",
                    event_data: xp1.toJSON({
                        event_id: G.event_id,
                        event_timestamp: K,
                        timestamp: K,
                        experiment_id: G.experiment_id,
                        variation_id: G.variation_id,
                        environment: G.environment,
                        user_attributes: G.user_attributes,
                        experiment_metadata: G.experiment_metadata,
                        device_id: G.device_id
                    })
                });
                continue
            }
            let Z = G.event_name || B.body || "unknown",
                Y = G.core_metadata,
                J = G.user_metadata,
                X = G.event_metadata || {};
            if (!Y) {
                Q.push({
                    event_type: "ClaudeCodeInternalEvent",
                    event_data: isA.toJSON({
                        event_name: Z,
                        client_timestamp: this.hrTimeToDate(B.hrTime),
                        session_id: h0(),
                        additional_metadata: JSON.stringify({
                            transform_error: "core_metadata attribute is missing"
                        })
                    })
                });
                continue
            }
            let I = IiQ(Y, J, X),
                W = {
                    ...I.additional
                };
            Q.push({
                event_type: "ClaudeCodeInternalEvent",
                event_data: isA.toJSON({
                    event_name: Z,
                    client_timestamp: this.hrTimeToDate(B.hrTime),
                    device_id: G.user_id,
                    email: J?.email,
                    ...I.core,
                    env: I.env,
                    process: I.process,
                    additional_metadata: Object.keys(W).length > 0 ? JSON.stringify(W) : void 0
                })
            })
        }
        return {
            events: Q
        }
    }
    async shutdown() {
        this.isShutdown = !0, this.resetBackoff(), await this.forceFlush()
    }
    async forceFlush() {
        await Promise.all(this.pendingExports)
    }
}
