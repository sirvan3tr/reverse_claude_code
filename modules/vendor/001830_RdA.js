var RdA = U((S6Q) => {
    Object.defineProperty(S6Q, "__esModule", {
        value: !0
    });
    var lx = CQ(),
        T6Q = KCA(),
        vI4 = $5A(),
        kI4 = MdA(),
        bI4 = 100,
        jdA;
    class q5A {
        constructor() {
            this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = P6Q()
        }
        static clone(A) {
            return A ? A.clone() : new q5A
        }
        clone() {
            let A = new q5A;
            return A._breadcrumbs = [...this._breadcrumbs], A._tags = {
                ...this._tags
            }, A._extra = {
                ...this._extra
            }, A._contexts = {
                ...this._contexts
            }, A._user = this._user, A._level = this._level, A._span = this._span, A._session = this._session, A._transactionName = this._transactionName, A._fingerprint = this._fingerprint, A._eventProcessors = [...this._eventProcessors], A._requestSession = this._requestSession, A._attachments = [...this._attachments], A._sdkProcessingMetadata = {
                ...this._sdkProcessingMetadata
            }, A._propagationContext = {
                ...this._propagationContext
            }, A._client = this._client, A
        }
        setClient(A) {
            this._client = A
        }
        getClient() {
            return this._client
        }
        addScopeListener(A) {
            this._scopeListeners.push(A)
        }
        addEventProcessor(A) {
            return this._eventProcessors.push(A), this
        }
        setUser(A) {
            if (this._user = A || {
                    email: void 0,
                    id: void 0,
                    ip_address: void 0,
                    segment: void 0,
                    username: void 0
                }, this._session) vI4.updateSession(this._session, {
                user: A
            });
            return this._notifyScopeListeners(), this
        }
        getUser() {
            return this._user
        }
        getRequestSession() {
            return this._requestSession
        }
        setRequestSession(A) {
            return this._requestSession = A, this
        }
        setTags(A) {
            return this._tags = {
                ...this._tags,
                ...A
            }, this._notifyScopeListeners(), this
        }
        setTag(A, Q) {
            return this._tags = {
                ...this._tags,
                [A]: Q
            }, this._notifyScopeListeners(), this
        }
        setExtras(A) {
            return this._extra = {
                ...this._extra,
                ...A
            }, this._notifyScopeListeners(), this
        }
        setExtra(A, Q) {
            return this._extra = {
                ...this._extra,
                [A]: Q
            }, this._notifyScopeListeners(), this
        }
        setFingerprint(A) {
            return this._fingerprint = A, this._notifyScopeListeners(), this
        }
        setLevel(A) {
            return this._level = A, this._notifyScopeListeners(), this
        }
        setTransactionName(A) {
            return this._transactionName = A, this._notifyScopeListeners(), this
        }
        setContext(A, Q) {
            if (Q === null) delete this._contexts[A];
            else this._contexts[A] = Q;
            return this._notifyScopeListeners(), this
        }
        setSpan(A) {
            return this._span = A, this._notifyScopeListeners(), this
        }
        getSpan() {
            return this._span
        }
        getTransaction() {
            let A = this._span;
            return A && A.transaction
        }
        setSession(A) {
            if (!A) delete this._session;
            else this._session = A;
            return this._notifyScopeListeners(), this
        }
        getSession() {
            return this._session
        }
        update(A) {
            if (!A) return this;
            let Q = typeof A === "function" ? A(this) : A;
            if (Q instanceof q5A) {
                let B = Q.getScopeData();
                if (this._tags = {
                        ...this._tags,
                        ...B.tags
                    }, this._extra = {
                        ...this._extra,
                        ...B.extra
                    }, this._contexts = {
                        ...this._contexts,
                        ...B.contexts
                    }, B.user && Object.keys(B.user).length) this._user = B.user;
                if (B.level) this._level = B.level;
                if (B.fingerprint.length) this._fingerprint = B.fingerprint;
                if (Q.getRequestSession()) this._requestSession = Q.getRequestSession();
                if (B.propagationContext) this._propagationContext = B.propagationContext
            } else if (lx.isPlainObject(Q)) {
                let B = A;
                if (this._tags = {
                        ...this._tags,
                        ...B.tags
                    }, this._extra = {
                        ...this._extra,
                        ...B.extra
                    }, this._contexts = {
                        ...this._contexts,
                        ...B.contexts
                    }, B.user) this._user = B.user;
                if (B.level) this._level = B.level;
                if (B.fingerprint) this._fingerprint = B.fingerprint;
                if (B.requestSession) this._requestSession = B.requestSession;
                if (B.propagationContext) this._propagationContext = B.propagationContext
            }
            return this
        }
        clear() {
            return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._requestSession = void 0, this._span = void 0, this._session = void 0, this._notifyScopeListeners(), this._attachments = [], this._propagationContext = P6Q(), this
        }
        addBreadcrumb(A, Q) {
            let B = typeof Q === "number" ? Q : bI4;
            if (B <= 0) return this;
            let G = {
                    timestamp: lx.dateTimestampInSeconds(),
                    ...A
                },
                Z = this._breadcrumbs;
            return Z.push(G), this._breadcrumbs = Z.length > B ? Z.slice(-B) : Z, this._notifyScopeListeners(), this
        }
        getLastBreadcrumb() {
            return this._breadcrumbs[this._breadcrumbs.length - 1]
        }
        clearBreadcrumbs() {
            return this._breadcrumbs = [], this._notifyScopeListeners(), this
        }
        addAttachment(A) {
            return this._attachments.push(A), this
        }
        getAttachments() {
            return this.getScopeData().attachments
        }
        clearAttachments() {
            return this._attachments = [], this
        }
        getScopeData() {
            let {
                _breadcrumbs: A,
                _attachments: Q,
                _contexts: B,
                _tags: G,
                _extra: Z,
                _user: Y,
                _level: J,
                _fingerprint: X,
                _eventProcessors: I,
                _propagationContext: W,
                _sdkProcessingMetadata: K,
                _transactionName: V,
                _span: H
            } = this;
            return {
                breadcrumbs: A,
                attachments: Q,
                contexts: B,
                tags: G,
                extra: Z,
                user: Y,
                level: J,
                fingerprint: X || [],
                eventProcessors: I,
                propagationContext: W,
                sdkProcessingMetadata: K,
                transactionName: V,
                span: H
            }
        }
        applyToEvent(A, Q = {}, B = []) {
            kI4.applyScopeDataToEvent(A, this.getScopeData());
            let G = [...B, ...T6Q.getGlobalEventProcessors(), ...this._eventProcessors];
            return T6Q.notifyEventProcessors(G, A, Q)
        }
        setSDKProcessingMetadata(A) {
            return this._sdkProcessingMetadata = {
                ...this._sdkProcessingMetadata,
                ...A
            }, this
        }
        setPropagationContext(A) {
            return this._propagationContext = A, this
        }
        getPropagationContext() {
            return this._propagationContext
        }
        captureException(A, Q) {
            let B = Q && Q.event_id ? Q.event_id : lx.uuid4();
            if (!this._client) return lx.logger.warn("No client configured on scope - will not capture exception!"), B;
            let G = Error("Sentry syntheticException");
            return this._client.captureException(A, {
                originalException: A,
                syntheticException: G,
                ...Q,
                event_id: B
            }, this), B
        }
        captureMessage(A, Q, B) {
            let G = B && B.event_id ? B.event_id : lx.uuid4();
            if (!this._client) return lx.logger.warn("No client configured on scope - will not capture message!"), G;
            let Z = Error(A);
            return this._client.captureMessage(A, Q, {
                originalException: A,
                syntheticException: Z,
                ...B,
                event_id: G
            }, this), G
        }
        captureEvent(A, Q) {
            let B = Q && Q.event_id ? Q.event_id : lx.uuid4();
            if (!this._client) return lx.logger.warn("No client configured on scope - will not capture event!"), B;
            return this._client.captureEvent(A, {
                ...Q,
                event_id: B
            }, this), B
        }
        _notifyScopeListeners() {
            if (!this._notifyingListeners) this._notifyingListeners = !0, this._scopeListeners.forEach((A) => {
                A(this)
            }), this._notifyingListeners = !1
        }
    }

    function fI4() {
        if (!jdA) jdA = new q5A;
        return jdA
    }

    function hI4(A) {
        jdA = A
    }

    function P6Q() {
        return {
            traceId: lx.uuid4(),
            spanId: lx.uuid4().substring(16)
        }
    }
    S6Q.Scope = q5A;
    S6Q.getGlobalScope = fI4;
    S6Q.setGlobalScope = hI4
});
