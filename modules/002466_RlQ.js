var RlQ = U((P1G, MlQ) => {
    var {
        pipeline: fH8
    } = LA("node:stream"), {
        fetching: hH8
    } = rwA(), {
        makeRequest: gH8
    } = AZA(), {
        webidl: Yg
    } = BF(), {
        EventSourceStream: uH8
    } = $lQ(), {
        parseMIMEType: mH8
    } = vU(), {
        createFastMessageEvent: dH8
    } = JZA(), {
        isNetworkError: UlQ
    } = awA(), {
        delay: pH8
    } = Hg1(), {
        kEnumerableProperty: J1A
    } = N3(), {
        environmentSettingsObject: wlQ
    } = KN(), qlQ = !1, NlQ = 3000, WqA = 0, LlQ = 1, KqA = 2, cH8 = "anonymous", lH8 = "use-credentials";
    class VZA extends EventTarget {
        #A = {
            open: null,
            error: null,
            message: null
        };
        #Q = null;
        #B = !1;
        #Z = WqA;
        #G = null;
        #X = null;
        #Y;
        #K;
        constructor(A, Q = {}) {
            super();
            Yg.util.markAsUncloneable(this);
            let B = "EventSource constructor";
            if (Yg.argumentLengthCheck(arguments, 1, B), !qlQ) qlQ = !0, process.emitWarning("EventSource is experimental, expect them to change at any time.", {
                code: "UNDICI-ES"
            });
            A = Yg.converters.USVString(A, B, "url"), Q = Yg.converters.EventSourceInitDict(Q, B, "eventSourceInitDict"), this.#Y = Q.dispatcher, this.#K = {
                lastEventId: "",
                reconnectionTime: NlQ
            };
            let G = wlQ,
                Z;
            try {
                Z = new URL(A, G.settingsObject.baseUrl), this.#K.origin = Z.origin
            } catch (X) {
                throw new DOMException(X, "SyntaxError")
            }
            this.#Q = Z.href;
            let Y = cH8;
            if (Q.withCredentials) Y = lH8, this.#B = !0;
            let J = {
                redirect: "follow",
                keepalive: !0,
                mode: "cors",
                credentials: Y === "anonymous" ? "same-origin" : "omit",
                referrer: "no-referrer"
            };
            J.client = wlQ.settingsObject, J.headersList = [
                ["accept", {
                    name: "accept",
                    value: "text/event-stream"
                }]
            ], J.cache = "no-store", J.initiator = "other", J.urlList = [new URL(this.#Q)], this.#G = gH8(J), this.#V()
        }
        get readyState() {
            return this.#Z
        }
        get url() {
            return this.#Q
        }
        get withCredentials() {
            return this.#B
        }
        #V() {
            if (this.#Z === KqA) return;
            this.#Z = WqA;
            let A = {
                    request: this.#G,
                    dispatcher: this.#Y
                },
                Q = (B) => {
                    if (UlQ(B)) this.dispatchEvent(new Event("error")), this.close();
                    this.#I()
                };
            A.processResponseEndOfBody = Q, A.processResponse = (B) => {
                if (UlQ(B))
                    if (B.aborted) {
                        this.close(), this.dispatchEvent(new Event("error"));
                        return
                    } else {
                        this.#I();
                        return
                    } let G = B.headersList.get("content-type", !0),
                    Z = G !== null ? mH8(G) : "failure",
                    Y = Z !== "failure" && Z.essence === "text/event-stream";
                if (B.status !== 200 || Y === !1) {
                    this.close(), this.dispatchEvent(new Event("error"));
                    return
                }
                this.#Z = LlQ, this.dispatchEvent(new Event("open")), this.#K.origin = B.urlList[B.urlList.length - 1].origin;
                let J = new uH8({
                    eventSourceSettings: this.#K,
                    push: (X) => {
                        this.dispatchEvent(dH8(X.type, X.options))
                    }
                });
                fH8(B.body.stream, J, (X) => {
                    if (X?.aborted === !1) this.close(), this.dispatchEvent(new Event("error"))
                })
            }, this.#X = hH8(A)
        }
        async #I() {
            if (this.#Z === KqA) return;
            if (this.#Z = WqA, this.dispatchEvent(new Event("error")), await pH8(this.#K.reconnectionTime), this.#Z !== WqA) return;
            if (this.#K.lastEventId.length) this.#G.headersList.set("last-event-id", this.#K.lastEventId, !0);
            this.#V()
        }
        close() {
            if (Yg.brandCheck(this, VZA), this.#Z === KqA) return;
            this.#Z = KqA, this.#X.abort(), this.#G = null
        }
        get onopen() {
            return this.#A.open
        }
        set onopen(A) {
            if (this.#A.open) this.removeEventListener("open", this.#A.open);
            if (typeof A === "function") this.#A.open = A, this.addEventListener("open", A);
            else this.#A.open = null
        }
        get onmessage() {
            return this.#A.message
        }
        set onmessage(A) {
            if (this.#A.message) this.removeEventListener("message", this.#A.message);
            if (typeof A === "function") this.#A.message = A, this.addEventListener("message", A);
            else this.#A.message = null
        }
        get onerror() {
            return this.#A.error
        }
        set onerror(A) {
            if (this.#A.error) this.removeEventListener("error", this.#A.error);
            if (typeof A === "function") this.#A.error = A, this.addEventListener("error", A);
            else this.#A.error = null
        }
    }
    var OlQ = {
        CONNECTING: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: WqA,
            writable: !1
        },
        OPEN: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: LlQ,
            writable: !1
        },
        CLOSED: {
            __proto__: null,
            configurable: !1,
            enumerable: !0,
            value: KqA,
            writable: !1
        }
    };
    Object.defineProperties(VZA, OlQ);
    Object.defineProperties(VZA.prototype, OlQ);
    Object.defineProperties(VZA.prototype, {
        close: J1A,
        onerror: J1A,
        onmessage: J1A,
        onopen: J1A,
        readyState: J1A,
        url: J1A,
        withCredentials: J1A
    });
    Yg.converters.EventSourceInitDict = Yg.dictionaryConverter([{
        key: "withCredentials",
        converter: Yg.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "dispatcher",
        converter: Yg.converters.any
    }]);
    MlQ.exports = {
        EventSource: VZA,
        defaultReconnectionTime: NlQ
    }
});

