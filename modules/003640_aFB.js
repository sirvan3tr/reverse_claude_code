var aFB = U((sHG, nFB) => {
    var {
        create: a23,
        defineProperty: SA1,
        getOwnPropertyDescriptor: o23,
        getOwnPropertyNames: r23,
        getPrototypeOf: s23
    } = Object, t23 = Object.prototype.hasOwnProperty, e23 = (A, Q) => {
        for (var B in Q) SA1(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, dFB = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of r23(Q))
                if (!t23.call(A, Z) && Z !== B) SA1(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = o23(Q, Z)) || G.enumerable
                })
        }
        return A
    }, pFB = (A, Q, B) => (B = A != null ? a23(s23(A)) : {}, dFB(Q || !A || !A.__esModule ? SA1(B, "default", {
        value: A,
        enumerable: !0
    }) : B, A)), A93 = (A) => dFB(SA1({}, "__esModule", {
        value: !0
    }), A), cFB = {};
    e23(cFB, {
        Socks5Server: () => iFB,
        createServer: () => Z93,
        defaultConnectionHandler: () => oi1
    });
    nFB.exports = A93(cFB);
    var Q93 = pFB(LA("net")),
        lFB = ((A) => {
            return A[A.connect = 1] = "connect", A[A.bind = 2] = "bind", A[A.udp = 3] = "udp", A
        })(lFB || {}),
        ai1 = ((A) => {
            return A[A.REQUEST_GRANTED = 0] = "REQUEST_GRANTED", A[A.GENERAL_FAILURE = 1] = "GENERAL_FAILURE", A[A.CONNECTION_NOT_ALLOWED = 2] = "CONNECTION_NOT_ALLOWED", A[A.NETWORK_UNREACHABLE = 3] = "NETWORK_UNREACHABLE", A[A.HOST_UNREACHABLE = 4] = "HOST_UNREACHABLE", A[A.CONNECTION_REFUSED = 5] = "CONNECTION_REFUSED", A[A.TTL_EXPIRED = 6] = "TTL_EXPIRED", A[A.COMMAND_NOT_SUPPORTED = 7] = "COMMAND_NOT_SUPPORTED", A[A.ADDRESS_TYPE_NOT_SUPPORTED = 8] = "ADDRESS_TYPE_NOT_SUPPORTED", A
        })(ai1 || {}),
        B93 = class {
            constructor(A, Q) {
                this.errorHandler = () => {}, this.metadata = {}, this.socket = Q, this.server = A, Q.on("error", this.errorHandler), Q.pause(), this.handleGreeting()
            }
            readBytes(A) {
                return new Promise((Q) => {
                    let B = Buffer.allocUnsafe(A),
                        G = 0,
                        Z = (Y) => {
                            let J = Math.min(Y.length, A - G);
                            if (Y.copy(B, G, 0, J), G += J, G < A) return;
                            this.socket.removeListener("data", Z), this.socket.push(Y.subarray(J)), Q(B), this.socket.pause()
                        };
                    this.socket.on("data", Z), this.socket.resume()
                })
            }
            async handleGreeting() {
                if ((await this.readBytes(1)).readUInt8() !== 5) return this.socket.destroy();
                let Q = (await this.readBytes(1)).readUInt8();
                if (Q > 128 || Q === 0) return this.socket.destroy();
                let B = await this.readBytes(Q),
                    G = this.server.authHandler ? 2 : 0;
                if (!B.includes(G)) return this.socket.write(Buffer.from([5, 255])), this.socket.destroy();
                if (this.socket.write(Buffer.from([5, G])), this.server.authHandler) this.handleUserPassword();
                else this.handleConnectionRequest()
            }
            async handleUserPassword() {
                await this.readBytes(1);
                let A = (await this.readBytes(1)).readUint8(),
                    Q = (await this.readBytes(A)).toString(),
                    B = (await this.readBytes(1)).readUint8(),
                    G = (await this.readBytes(B)).toString();
                this.username = Q, this.password = G;
                let Z = !1,
                    Y = () => {
                        if (Z) return;
                        Z = !0, this.socket.write(Buffer.from([1, 0])), this.handleConnectionRequest()
                    },
                    J = () => {
                        if (Z) return;
                        Z = !0, this.socket.write(Buffer.from([1, 1])), this.socket.destroy()
                    },
                    X = await this.server.authHandler(this, Y, J);
                if (X === !0) Y();
                else if (X === !1) J()
            }
            async handleConnectionRequest() {
                await this.readBytes(1);
                let A = (await this.readBytes(1))[0],
                    Q = lFB[A];
                if (!Q) return this.socket.destroy();
                this.command = Q, await this.readBytes(1);
                let B = (await this.readBytes(1)).readUInt8(),
                    G = "";
                switch (B) {
                    case 1:
                        G = (await this.readBytes(4)).join(".");
                        break;
                    case 3:
                        let W = (await this.readBytes(1)).readUInt8();
                        G = (await this.readBytes(W)).toString();
                        break;
                    case 4:
                        let K = await this.readBytes(16);
                        for (let V = 0; V < 16; V++) {
                            if (V % 2 === 0 && V > 0) G += ":";
                            G += `${K[V]<16?"0":""}${K[V].toString(16)}`
                        }
                        break;
                    default:
                        this.socket.destroy();
                        return
                }
                let Z = (await this.readBytes(2)).readUInt16BE();
                if (!this.server.supportedCommands.has(Q)) return this.socket.write(Buffer.from([5, 7])), this.socket.destroy();
                this.destAddress = G, this.destPort = Z;
                let Y = !1,
                    J = () => {
                        if (Y) return;
                        Y = !0, this.connect()
                    };
                if (!this.server.rulesetValidator) return J();
                let X = () => {
                        if (Y) return;
                        Y = !0, this.socket.write(Buffer.from([5, 2, 0, 1, 0, 0, 0, 0, 0, 0])), this.socket.destroy()
                    },
                    I = await this.server.rulesetValidator(this, J, X);
                if (I === !0) J();
                else if (I === !1) X()
            }
            connect() {
                this.socket.removeListener("error", this.errorHandler), this.server.connectionHandler(this, (A) => {
                    if (ai1[A] === void 0) throw Error(`"${A}" is not a valid status.`);
                    if (this.socket.write(Buffer.from([5, ai1[A], 0, 1, 0, 0, 0, 0, 0, 0])), A !== "REQUEST_GRANTED") this.socket.destroy()
                }), this.socket.resume()
            }
        },
        G93 = pFB(LA("net"));

    function oi1(A, Q) {
        if (A.command !== "connect") return Q("COMMAND_NOT_SUPPORTED");
        A.socket.on("error", () => {});
        let B = G93.default.createConnection({
            host: A.destAddress,
            port: A.destPort
        });
        B.setNoDelay();
        let G = !1;
        return B.on("error", (Z) => {
            if (!G) switch (Z.code) {
                case "EINVAL":
                case "ENOENT":
                case "ENOTFOUND":
                case "ETIMEDOUT":
                case "EADDRNOTAVAIL":
                case "EHOSTUNREACH":
                    Q("HOST_UNREACHABLE");
                    break;
                case "ENETUNREACH":
                    Q("NETWORK_UNREACHABLE");
                    break;
                case "ECONNREFUSED":
                    Q("CONNECTION_REFUSED");
                    break;
                default:
                    Q("GENERAL_FAILURE")
            }
        }), B.on("ready", () => {
            G = !0, Q("REQUEST_GRANTED"), A.socket.pipe(B).pipe(A.socket)
        }), A.socket.on("close", () => B.destroy()), B
    }
    var iFB = class {
        constructor() {
            this.supportedCommands = new Set(["connect"]), this.connectionHandler = oi1, this.server = Q93.default.createServer((A) => {
                A.setNoDelay(), this._handleConnection(A)
            })
        }
        listen(...A) {
            return this.server.listen(...A), this
        }
        close(A) {
            return this.server.close(A), this
        }
        setAuthHandler(A) {
            return this.authHandler = A, this
        }
        disableAuthHandler() {
            return this.authHandler = void 0, this
        }
        setRulesetValidator(A) {
            return this.rulesetValidator = A, this
        }
        disableRulesetValidator() {
            return this.rulesetValidator = void 0, this
        }
        setConnectionHandler(A) {
            return this.connectionHandler = A, this
        }
        useDefaultConnectionHandler() {
            return this.connectionHandler = oi1, this
        }
        _handleConnection(A) {
            return new B93(this, A), this
        }
    };

    function Z93(A) {
        let Q = new iFB;
        if (A?.auth) Q.setAuthHandler((B) => {
            return B.username === A.auth.username && B.password === A.auth.password
        });
        if (A?.port) Q.listen(A.port, A.hostname);
        return Q
    }
});

