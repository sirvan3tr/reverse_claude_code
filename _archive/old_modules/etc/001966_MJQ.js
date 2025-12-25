var MJQ = U((OJQ) => {
    Object.defineProperty(OJQ, "__esModule", {
        value: !0
    });
    var Ay = CQ(),
        q_4 = LJQ(),
        ne = dCA(),
        oc = Ay.GLOBAL_OBJ;
    class pCA {
        static __initStatic() {
            this.id = "Offline"
        }
        constructor(A = {}) {
            this.name = pCA.id, this.maxStoredEvents = A.maxStoredEvents || 30, this.offlineEventStore = q_4.createInstance({
                name: "sentry/offlineEventStore"
            })
        }
        setupOnce(A, Q) {
            if (this.hub = Q(), "addEventListener" in oc) oc.addEventListener("online", () => {
                this._sendEvents().catch(() => {
                    ne.DEBUG_BUILD && Ay.logger.warn("could not send cached events")
                })
            });
            let B = (G) => {
                if (this.hub && this.hub.getIntegration(pCA)) {
                    if ("navigator" in oc && "onLine" in oc.navigator && !oc.navigator.onLine) return ne.DEBUG_BUILD && Ay.logger.log("Event dropped due to being a offline - caching instead"), this._cacheEvent(G).then((Z) => this._enforceMaxEvents()).catch((Z) => {
                        ne.DEBUG_BUILD && Ay.logger.warn("could not cache event while offline")
                    }), null
                }
                return G
            };
            if (B.id = this.name, A(B), "navigator" in oc && "onLine" in oc.navigator && oc.navigator.onLine) this._sendEvents().catch(() => {
                ne.DEBUG_BUILD && Ay.logger.warn("could not send cached events")
            })
        }
        async _cacheEvent(A) {
            return this.offlineEventStore.setItem(Ay.uuid4(), Ay.normalize(A))
        }
        async _enforceMaxEvents() {
            let A = [];
            return this.offlineEventStore.iterate((Q, B, G) => {
                A.push({
                    cacheKey: B,
                    event: Q
                })
            }).then(() => this._purgeEvents(A.sort((Q, B) => (B.event.timestamp || 0) - (Q.event.timestamp || 0)).slice(this.maxStoredEvents < A.length ? this.maxStoredEvents : A.length).map((Q) => Q.cacheKey))).catch((Q) => {
                ne.DEBUG_BUILD && Ay.logger.warn("could not enforce max events")
            })
        }
        async _purgeEvent(A) {
            return this.offlineEventStore.removeItem(A)
        }
        async _purgeEvents(A) {
            return Promise.all(A.map((Q) => this._purgeEvent(Q))).then()
        }
        async _sendEvents() {
            return this.offlineEventStore.iterate((A, Q, B) => {
                if (this.hub) this.hub.captureEvent(A), this._purgeEvent(Q).catch((G) => {
                    ne.DEBUG_BUILD && Ay.logger.warn("could not purge event from cache")
                });
                else ne.DEBUG_BUILD && Ay.logger.warn("no hub found - could not send cached event")
            })
        }
    }
    pCA.__initStatic();
    OJQ.Offline = pCA
});
