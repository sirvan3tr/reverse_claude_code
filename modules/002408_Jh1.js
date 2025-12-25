var Jh1 = U((jAG, NuQ) => {
    var {
        kProxy: VJ8,
        kClose: HJ8,
        kDestroy: DJ8,
        kInterceptors: FJ8
    } = bJ(), {
        URL: bwA
    } = LA("node:url"), EJ8 = pGA(), zJ8 = dGA(), CJ8 = RGA(), {
        InvalidArgumentError: DoA,
        RequestAbortedError: $J8,
        SecureProxyConnectionError: UJ8
    } = o7(), $uQ = DwA(), VoA = Symbol("proxy agent"), HoA = Symbol("proxy client"), fwA = Symbol("proxy headers"), Yh1 = Symbol("request tls settings"), UuQ = Symbol("proxy tls settings"), wuQ = Symbol("connect endpoint function");

    function wJ8(A) {
        return A === "https:" ? 443 : 80
    }

    function qJ8(A, Q) {
        return new zJ8(A, Q)
    }
    var NJ8 = () => {};
    class quQ extends CJ8 {
        constructor(A) {
            super();
            if (!A || typeof A === "object" && !(A instanceof bwA) && !A.uri) throw new DoA("Proxy uri is mandatory");
            let {
                clientFactory: Q = qJ8
            } = A;
            if (typeof Q !== "function") throw new DoA("Proxy opts.clientFactory must be a function.");
            let B = this.#A(A),
                {
                    href: G,
                    origin: Z,
                    port: Y,
                    protocol: J,
                    username: X,
                    password: I,
                    hostname: W
                } = B;
            if (this[VJ8] = {
                    uri: G,
                    protocol: J
                }, this[FJ8] = A.interceptors?.ProxyAgent && Array.isArray(A.interceptors.ProxyAgent) ? A.interceptors.ProxyAgent : [], this[Yh1] = A.requestTls, this[UuQ] = A.proxyTls, this[fwA] = A.headers || {}, A.auth && A.token) throw new DoA("opts.auth cannot be used in combination with opts.token");
            else if (A.auth) this[fwA]["proxy-authorization"] = `Basic ${A.auth}`;
            else if (A.token) this[fwA]["proxy-authorization"] = A.token;
            else if (X && I) this[fwA]["proxy-authorization"] = `Basic ${Buffer.from(`${decodeURIComponent(X)}:${decodeURIComponent(I)}`).toString("base64")}`;
            let K = $uQ({
                ...A.proxyTls
            });
            this[wuQ] = $uQ({
                ...A.requestTls
            }), this[HoA] = Q(B, {
                connect: K
            }), this[VoA] = new EJ8({
                ...A,
                connect: async (V, H) => {
                    let D = V.host;
                    if (!V.port) D += `:${wJ8(V.protocol)}`;
                    try {
                        let {
                            socket: F,
                            statusCode: E
                        } = await this[HoA].connect({
                            origin: Z,
                            port: Y,
                            path: D,
                            signal: V.signal,
                            headers: {
                                ...this[fwA],
                                host: V.host
                            },
                            servername: this[UuQ]?.servername || W
                        });
                        if (E !== 200) F.on("error", NJ8).destroy(), H(new $J8(`Proxy response (${E}) !== 200 when HTTP Tunneling`));
                        if (V.protocol !== "https:") {
                            H(null, F);
                            return
                        }
                        let z;
                        if (this[Yh1]) z = this[Yh1].servername;
                        else z = V.servername;
                        this[wuQ]({
                            ...V,
                            servername: z,
                            httpSocket: F
                        }, H)
                    } catch (F) {
                        if (F.code === "ERR_TLS_CERT_ALTNAME_INVALID") H(new UJ8(F));
                        else H(F)
                    }
                }
            })
        }
        dispatch(A, Q) {
            let B = LJ8(A.headers);
            if (OJ8(B), B && !("host" in B) && !("Host" in B)) {
                let {
                    host: G
                } = new bwA(A.origin);
                B.host = G
            }
            return this[VoA].dispatch({
                ...A,
                headers: B
            }, Q)
        }
        #A(A) {
            if (typeof A === "string") return new bwA(A);
            else if (A instanceof bwA) return A;
            else return new bwA(A.uri)
        }
        async [HJ8]() {
            await this[VoA].close(), await this[HoA].close()
        }
        async [DJ8]() {
            await this[VoA].destroy(), await this[HoA].destroy()
        }
    }

    function LJ8(A) {
        if (Array.isArray(A)) {
            let Q = {};
            for (let B = 0; B < A.length; B += 2) Q[A[B]] = A[B + 1];
            return Q
        }
        return A
    }

    function OJ8(A) {
        if (A && Object.keys(A).find((B) => B.toLowerCase() === "proxy-authorization")) throw new DoA("Proxy-Authorization should be sent in ProxyAgent constructor")
    }
    NuQ.exports = quQ
});
