var KL1 = U((y8Q) => {
    Object.defineProperty(y8Q, "__esModule", {
        value: !0
    });
    var y7 = CQ(),
        lV4 = idA(),
        ix = XK(),
        _8Q = YL1(),
        iV4 = vO(),
        nV4 = cx(),
        adA = Xh(),
        aV4 = R8Q(),
        j8Q = $5A(),
        oV4 = _e(),
        rV4 = OdA(),
        T8Q = "Not capturing exception because it's already been captured.";
    class P8Q {
        constructor(A) {
            if (this._options = A, this._integrations = {}, this._integrationsInitialized = !1, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], A.dsn) this._dsn = y7.makeDsn(A.dsn);
            else ix.DEBUG_BUILD && y7.logger.warn("No DSN provided, client will not send events.");
            if (this._dsn) {
                let Q = lV4.getEnvelopeEndpointWithUrlEncodedAuth(this._dsn, A);
                this._transport = A.transport({
                    tunnel: this._options.tunnel,
                    recordDroppedEvent: this.recordDroppedEvent.bind(this),
                    ...A.transportOptions,
                    url: Q
                })
            }
        }
        captureException(A, Q, B) {
            if (y7.checkOrSetAlreadyCaught(A)) {
                ix.DEBUG_BUILD && y7.logger.log(T8Q);
                return
            }
            let G = Q && Q.event_id;
            return this._process(this.eventFromException(A, Q).then((Z) => this._captureEvent(Z, Q, B)).then((Z) => {
                G = Z
            })), G
        }
        captureMessage(A, Q, B, G) {
            let Z = B && B.event_id,
                Y = y7.isParameterizedString(A) ? A : String(A),
                J = y7.isPrimitive(A) ? this.eventFromMessage(Y, Q, B) : this.eventFromException(A, B);
            return this._process(J.then((X) => this._captureEvent(X, B, G)).then((X) => {
                Z = X
            })), Z
        }
        captureEvent(A, Q, B) {
            if (Q && Q.originalException && y7.checkOrSetAlreadyCaught(Q.originalException)) {
                ix.DEBUG_BUILD && y7.logger.log(T8Q);
                return
            }
            let G = Q && Q.event_id,
                Y = (A.sdkProcessingMetadata || {}).capturedSpanScope;
            return this._process(this._captureEvent(A, Q, Y || B).then((J) => {
                G = J
            })), G
        }
        captureSession(A) {
            if (typeof A.release !== "string") ix.DEBUG_BUILD && y7.logger.warn("Discarded session because of missing or non-string release");
            else this.sendSession(A), j8Q.updateSession(A, {
                init: !1
            })
        }
        getDsn() {
            return this._dsn
        }
        getOptions() {
            return this._options
        }
        getSdkMetadata() {
            return this._options._metadata
        }
        getTransport() {
            return this._transport
        }
        flush(A) {
            let Q = this._transport;
            if (Q) {
                if (this.metricsAggregator) this.metricsAggregator.flush();
                return this._isClientDoneProcessing(A).then((B) => {
                    return Q.flush(A).then((G) => B && G)
                })
            } else return y7.resolvedSyncPromise(!0)
        }
        close(A) {
            return this.flush(A).then((Q) => {
                if (this.getOptions().enabled = !1, this.metricsAggregator) this.metricsAggregator.close();
                return Q
            })
        }
        getEventProcessors() {
            return this._eventProcessors
        }
        addEventProcessor(A) {
            this._eventProcessors.push(A)
        }
        setupIntegrations(A) {
            if (A && !this._integrationsInitialized || this._isEnabled() && !this._integrationsInitialized) this._setupIntegrations()
        }
        init() {
            if (this._isEnabled()) this._setupIntegrations()
        }
        getIntegrationById(A) {
            return this.getIntegrationByName(A)
        }
        getIntegrationByName(A) {
            return this._integrations[A]
        }
        getIntegration(A) {
            try {
                return this._integrations[A.id] || null
            } catch (Q) {
                return ix.DEBUG_BUILD && y7.logger.warn(`Cannot retrieve integration ${A.id} from the current Client`), null
            }
        }
        addIntegration(A) {
            let Q = this._integrations[A.name];
            if (adA.setupIntegration(this, A, this._integrations), !Q) adA.afterSetupIntegrations(this, [A])
        }
        sendEvent(A, Q = {}) {
            this.emit("beforeSendEvent", A, Q);
            let B = _8Q.createEventEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            for (let Z of Q.attachments || []) B = y7.addItemToEnvelope(B, y7.createAttachmentEnvelopeItem(Z, this._options.transportOptions && this._options.transportOptions.textEncoder));
            let G = this._sendEnvelope(B);
            if (G) G.then((Z) => this.emit("afterSendEvent", A, Z), null)
        }
        sendSession(A) {
            let Q = _8Q.createSessionEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            this._sendEnvelope(Q)
        }
        recordDroppedEvent(A, Q, B) {
            if (this._options.sendClientReports) {
                let G = typeof B === "number" ? B : 1,
                    Z = `${A}:${Q}`;
                ix.DEBUG_BUILD && y7.logger.log(`Recording outcome: "${Z}"${G>1?` (${G} times)`:""}`), this._outcomes[Z] = (this._outcomes[Z] || 0) + G
            }
        }
        captureAggregateMetrics(A) {
            ix.DEBUG_BUILD && y7.logger.log(`Flushing aggregated metrics, number of metrics: ${A.length}`);
            let Q = aV4.createMetricEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            this._sendEnvelope(Q)
        }
        on(A, Q) {
            if (!this._hooks[A]) this._hooks[A] = [];
            this._hooks[A].push(Q)
        }
        emit(A, ...Q) {
            if (this._hooks[A]) this._hooks[A].forEach((B) => B(...Q))
        }
        _setupIntegrations() {
            let {
                integrations: A
            } = this._options;
            this._integrations = adA.setupIntegrations(this, A), adA.afterSetupIntegrations(this, A), this._integrationsInitialized = !0
        }
        _updateSessionFromEvent(A, Q) {
            let B = !1,
                G = !1,
                Z = Q.exception && Q.exception.values;
            if (Z) {
                G = !0;
                for (let X of Z) {
                    let I = X.mechanism;
                    if (I && I.handled === !1) {
                        B = !0;
                        break
                    }
                }
            }
            let Y = A.status === "ok";
            if (Y && A.errors === 0 || Y && B) j8Q.updateSession(A, {
                ...B && {
                    status: "crashed"
                },
                errors: A.errors || Number(G || B)
            }), this.captureSession(A)
        }
        _isClientDoneProcessing(A) {
            return new y7.SyncPromise((Q) => {
                let B = 0,
                    G = 1,
                    Z = setInterval(() => {
                        if (this._numProcessing == 0) clearInterval(Z), Q(!0);
                        else if (B += G, A && B >= A) clearInterval(Z), Q(!1)
                    }, G)
            })
        }
        _isEnabled() {
            return this.getOptions().enabled !== !1 && this._transport !== void 0
        }
        _prepareEvent(A, Q, B, G = nV4.getIsolationScope()) {
            let Z = this.getOptions(),
                Y = Object.keys(this._integrations);
            if (!Q.integrations && Y.length > 0) Q.integrations = Y;
            return this.emit("preprocessEvent", A, Q), rV4.prepareEvent(Z, A, Q, B, this, G).then((J) => {
                if (J === null) return J;
                let X = {
                    ...G.getPropagationContext(),
                    ...B ? B.getPropagationContext() : void 0
                };
                if (!(J.contexts && J.contexts.trace) && X) {
                    let {
                        traceId: W,
                        spanId: K,
                        parentSpanId: V,
                        dsc: H
                    } = X;
                    J.contexts = {
                        trace: {
                            trace_id: W,
                            span_id: K,
                            parent_span_id: V
                        },
                        ...J.contexts
                    };
                    let D = H ? H : oV4.getDynamicSamplingContextFromClient(W, this, B);
                    J.sdkProcessingMetadata = {
                        dynamicSamplingContext: D,
                        ...J.sdkProcessingMetadata
                    }
                }
                return J
            })
        }
        _captureEvent(A, Q = {}, B) {
            return this._processEvent(A, Q, B).then((G) => {
                return G.event_id
            }, (G) => {
                if (ix.DEBUG_BUILD) {
                    let Z = G;
                    if (Z.logLevel === "log") y7.logger.log(Z.message);
                    else y7.logger.warn(Z)
                }
                return
            })
        }
        _processEvent(A, Q, B) {
            let G = this.getOptions(),
                {
                    sampleRate: Z
                } = G,
                Y = x8Q(A),
                J = S8Q(A),
                X = A.type || "error",
                I = `before send for type \`${X}\``;
            if (J && typeof Z === "number" && Math.random() > Z) return this.recordDroppedEvent("sample_rate", "error", A), y7.rejectedSyncPromise(new y7.SentryError(`Discarding event because it's not included in the random sample (sampling rate = ${Z})`, "log"));
            let W = X === "replay_event" ? "replay" : X,
                V = (A.sdkProcessingMetadata || {}).capturedSpanIsolationScope;
            return this._prepareEvent(A, Q, B, V).then((H) => {
                if (H === null) throw this.recordDroppedEvent("event_processor", W, A), new y7.SentryError("An event processor returned `null`, will not send event.", "log");
                if (Q.data && Q.data.__sentry__ === !0) return H;
                let F = tV4(G, H, Q);
                return sV4(F, I)
            }).then((H) => {
                if (H === null) {
                    if (this.recordDroppedEvent("before_send", W, A), Y) {
                        let z = 1 + (A.spans || []).length;
                        this.recordDroppedEvent("before_send", "span", z)
                    }
                    throw new y7.SentryError(`${I} returned \`null\`, will not send event.`, "log")
                }
                let D = B && B.getSession();
                if (!Y && D) this._updateSessionFromEvent(D, H);
                if (Y) {
                    let E = H.sdkProcessingMetadata && H.sdkProcessingMetadata.spanCountBeforeProcessing || 0,
                        z = H.spans ? H.spans.length : 0,
                        $ = E - z;
                    if ($ > 0) this.recordDroppedEvent("before_send", "span", $)
                }
                let F = H.transaction_info;
                if (Y && F && H.transaction !== A.transaction) H.transaction_info = {
                    ...F,
                    source: "custom"
                };
                return this.sendEvent(H, Q), H
            }).then(null, (H) => {
                if (H instanceof y7.SentryError) throw H;
                throw this.captureException(H, {
                    data: {
                        __sentry__: !0
                    },
                    originalException: H
                }), new y7.SentryError(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${H}`)
            })
        }
        _process(A) {
            this._numProcessing++, A.then((Q) => {
                return this._numProcessing--, Q
            }, (Q) => {
                return this._numProcessing--, Q
            })
        }
        _sendEnvelope(A) {
            if (this.emit("beforeEnvelope", A), this._isEnabled() && this._transport) return this._transport.send(A).then(null, (Q) => {
                ix.DEBUG_BUILD && y7.logger.error("Error while sending event:", Q)
            });
            else ix.DEBUG_BUILD && y7.logger.error("Transport disabled")
        }
        _clearOutcomes() {
            let A = this._outcomes;
            return this._outcomes = {}, Object.keys(A).map((Q) => {
                let [B, G] = Q.split(":");
                return {
                    reason: B,
                    category: G,
                    quantity: A[Q]
                }
            })
        }
    }

    function sV4(A, Q) {
        let B = `${Q} must return \`null\` or a valid event.`;
        if (y7.isThenable(A)) return A.then((G) => {
            if (!y7.isPlainObject(G) && G !== null) throw new y7.SentryError(B);
            return G
        }, (G) => {
            throw new y7.SentryError(`${Q} rejected with ${G}`)
        });
        else if (!y7.isPlainObject(A) && A !== null) throw new y7.SentryError(B);
        return A
    }

    function tV4(A, Q, B) {
        let {
            beforeSend: G,
            beforeSendTransaction: Z
        } = A;
        if (S8Q(Q) && G) return G(Q, B);
        if (x8Q(Q) && Z) {
            if (Q.spans) {
                let Y = Q.spans.length;
                Q.sdkProcessingMetadata = {
                    ...Q.sdkProcessingMetadata,
                    spanCountBeforeProcessing: Y
                }
            }
            return Z(Q, B)
        }
        return Q
    }

    function S8Q(A) {
        return A.type === void 0
    }

    function x8Q(A) {
        return A.type === "transaction"
    }

    function eV4(A) {
        let Q = iV4.getClient();
        if (!Q || !Q.addEventProcessor) return;
        Q.addEventProcessor(A)
    }
    y8Q.BaseClient = P8Q;
    y8Q.addEventProcessor = eV4
});
