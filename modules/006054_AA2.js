var AA2 = O(() => {
    M30();
    R30 = class R30 extends Event {
        constructor(A, Q) {
            var B, G;
            super(A), this.code = (B = Q == null ? void 0 : Q.code) != null ? B : void 0, this.message = (G = Q == null ? void 0 : Q.message) != null ? G : void 0
        } [Symbol.for("nodejs.util.inspect.custom")](A, Q, B) {
            return B(seB(this), Q)
        } [Symbol.for("Deno.customInspect")](A, Q) {
            return A(seB(this), Q)
        }
    };
    AWA = class AWA extends EventTarget {
        constructor(A, Q) {
            var B, G;
            super(), RV(this, JP), this.CONNECTING = 0, this.OPEN = 1, this.CLOSED = 2, RV(this, _w), RV(this, yBA), RV(this, oIA), RV(this, H81), RV(this, D81), RV(this, zTA), RV(this, tIA), RV(this, CTA, null), RV(this, Ta), RV(this, rIA), RV(this, eIA, null), RV(this, sIA, null), RV(this, FTA, null), RV(this, T30, async (Z) => {
                var Y;
                s3(this, rIA).reset();
                let {
                    body: J,
                    redirected: X,
                    status: I,
                    headers: W
                } = Z;
                if (I === 204) {
                    Bm(this, JP, ETA).call(this, "Server sent HTTP 204, not reconnecting", 204), this.close();
                    return
                }
                if (X ? oJ(this, oIA, new URL(Z.url)) : oJ(this, oIA, void 0), I !== 200) {
                    Bm(this, JP, ETA).call(this, `Non-200 status code (${I})`, I);
                    return
                }
                if (!(W.get("content-type") || "").startsWith("text/event-stream")) {
                    Bm(this, JP, ETA).call(this, 'Invalid content type, expected "text/event-stream"', I);
                    return
                }
                if (s3(this, _w) === this.CLOSED) return;
                oJ(this, _w, this.OPEN);
                let K = new Event("open");
                if ((Y = s3(this, FTA)) == null || Y.call(this, K), this.dispatchEvent(K), typeof J != "object" || !J || !("getReader" in J)) {
                    Bm(this, JP, ETA).call(this, "Invalid response body, expected a web ReadableStream", I), this.close();
                    return
                }
                let V = new TextDecoder,
                    H = J.getReader(),
                    D = !0;
                do {
                    let {
                        done: F,
                        value: E
                    } = await H.read();
                    E && s3(this, rIA).feed(V.decode(E, {
                        stream: !F
                    })), F && (D = !1, s3(this, rIA).reset(), Bm(this, JP, y30).call(this))
                } while (D)
            }), RV(this, P30, (Z) => {
                oJ(this, Ta, void 0), !(Z.name === "AbortError" || Z.type === "aborted") && Bm(this, JP, y30).call(this, _30(Z))
            }), RV(this, S30, (Z) => {
                typeof Z.id == "string" && oJ(this, CTA, Z.id);
                let Y = new MessageEvent(Z.event || "message", {
                    data: Z.data,
                    origin: s3(this, oIA) ? s3(this, oIA).origin : s3(this, yBA).origin,
                    lastEventId: Z.id || ""
                });
                s3(this, sIA) && (!Z.event || Z.event === "message") && s3(this, sIA).call(this, Y), this.dispatchEvent(Y)
            }), RV(this, x30, (Z) => {
                oJ(this, zTA, Z)
            }), RV(this, v30, () => {
                oJ(this, tIA, void 0), s3(this, _w) === this.CONNECTING && Bm(this, JP, j30).call(this)
            });
            try {
                if (A instanceof URL) oJ(this, yBA, A);
                else if (typeof A == "string") oJ(this, yBA, new URL(A, Nr3()));
                else throw Error("Invalid URL")
            } catch {
                throw qr3("An invalid or illegal string was specified")
            }
            oJ(this, rIA, V81({
                onEvent: s3(this, S30),
                onRetry: s3(this, x30)
            })), oJ(this, _w, this.CONNECTING), oJ(this, zTA, 3000), oJ(this, D81, (B = Q == null ? void 0 : Q.fetch) != null ? B : globalThis.fetch), oJ(this, H81, (G = Q == null ? void 0 : Q.withCredentials) != null ? G : !1), Bm(this, JP, j30).call(this)
        }
        get readyState() {
            return s3(this, _w)
        }
        get url() {
            return s3(this, yBA).href
        }
        get withCredentials() {
            return s3(this, H81)
        }
        get onerror() {
            return s3(this, eIA)
        }
        set onerror(A) {
            oJ(this, eIA, A)
        }
        get onmessage() {
            return s3(this, sIA)
        }
        set onmessage(A) {
            oJ(this, sIA, A)
        }
        get onopen() {
            return s3(this, FTA)
        }
        set onopen(A) {
            oJ(this, FTA, A)
        }
        addEventListener(A, Q, B) {
            let G = Q;
            super.addEventListener(A, G, B)
        }
        removeEventListener(A, Q, B) {
            let G = Q;
            super.removeEventListener(A, G, B)
        }
        close() {
            s3(this, tIA) && clearTimeout(s3(this, tIA)), s3(this, _w) !== this.CLOSED && (s3(this, Ta) && s3(this, Ta).abort(), oJ(this, _w, this.CLOSED), oJ(this, Ta, void 0))
        }
    };
    _w = new WeakMap, yBA = new WeakMap, oIA = new WeakMap, H81 = new WeakMap, D81 = new WeakMap, zTA = new WeakMap, tIA = new WeakMap, CTA = new WeakMap, Ta = new WeakMap, rIA = new WeakMap, eIA = new WeakMap, sIA = new WeakMap, FTA = new WeakMap, JP = new WeakSet, j30 = function() {
        oJ(this, _w, this.CONNECTING), oJ(this, Ta, new AbortController), s3(this, D81)(s3(this, yBA), Bm(this, JP, teB).call(this)).then(s3(this, T30)).catch(s3(this, P30))
    }, T30 = new WeakMap, P30 = new WeakMap, teB = function() {
        var A;
        let Q = {
            mode: "cors",
            redirect: "follow",
            headers: {
                Accept: "text/event-stream",
                ...s3(this, CTA) ? {
                    "Last-Event-ID": s3(this, CTA)
                } : void 0
            },
            cache: "no-store",
            signal: (A = s3(this, Ta)) == null ? void 0 : A.signal
        };
        return "window" in globalThis && (Q.credentials = this.withCredentials ? "include" : "same-origin"), Q
    }, S30 = new WeakMap, x30 = new WeakMap, ETA = function(A, Q) {
        var B;
        s3(this, _w) !== this.CLOSED && oJ(this, _w, this.CLOSED);
        let G = new R30("error", {
            code: Q,
            message: A
        });
        (B = s3(this, eIA)) == null || B.call(this, G), this.dispatchEvent(G)
    }, y30 = function(A, Q) {
        var B;
        if (s3(this, _w) === this.CLOSED) return;
        oJ(this, _w, this.CONNECTING);
        let G = new R30("error", {
            code: Q,
            message: A
        });
        (B = s3(this, eIA)) == null || B.call(this, G), this.dispatchEvent(G), oJ(this, tIA, setTimeout(s3(this, v30), s3(this, zTA)))
    }, v30 = new WeakMap, AWA.CONNECTING = 0, AWA.OPEN = 1, AWA.CLOSED = 2
});

