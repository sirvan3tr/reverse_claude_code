var M52 = U((x5) => {
    var e35 = x5 && x5.__createBinding || (Object.create ? function(A, Q, B, G) {
            if (G === void 0) G = B;
            var Z = Object.getOwnPropertyDescriptor(Q, B);
            if (!Z || ("get" in Z ? !Q.__esModule : Z.writable || Z.configurable)) Z = {
                enumerable: !0,
                get: function() {
                    return Q[B]
                }
            };
            Object.defineProperty(A, G, Z)
        } : function(A, Q, B, G) {
            if (G === void 0) G = B;
            A[G] = Q[B]
        }),
        A55 = x5 && x5.__exportStar || function(A, Q) {
            for (var B in A)
                if (B !== "default" && !Object.prototype.hasOwnProperty.call(Q, B)) e35(Q, A, B)
        };
    Object.defineProperty(x5, "__esModule", {
        value: !0
    });
    x5.createMessageConnection = x5.createServerSocketTransport = x5.createClientSocketTransport = x5.createServerPipeTransport = x5.createClientPipeTransport = x5.generateRandomPipeName = x5.StreamMessageWriter = x5.StreamMessageReader = x5.SocketMessageWriter = x5.SocketMessageReader = x5.PortMessageWriter = x5.PortMessageReader = x5.IPCMessageWriter = x5.IPCMessageReader = void 0;
    var VKA = $52();
    VKA.default.install();
    var U52 = LA("path"),
        Q55 = LA("os"),
        B55 = LA("crypto"),
        Y71 = LA("net"),
        ZL = G71();
    A55(G71(), x5);
    class q52 extends ZL.AbstractMessageReader {
        constructor(A) {
            super();
            this.process = A;
            let Q = this.process;
            Q.on("error", (B) => this.fireError(B)), Q.on("close", () => this.fireClose())
        }
        listen(A) {
            return this.process.on("message", A), ZL.Disposable.create(() => this.process.off("message", A))
        }
    }
    x5.IPCMessageReader = q52;
    class N52 extends ZL.AbstractMessageWriter {
        constructor(A) {
            super();
            this.process = A, this.errorCount = 0;
            let Q = this.process;
            Q.on("error", (B) => this.fireError(B)), Q.on("close", () => this.fireClose)
        }
        write(A) {
            try {
                if (typeof this.process.send === "function") this.process.send(A, void 0, void 0, (Q) => {
                    if (Q) this.errorCount++, this.handleError(Q, A);
                    else this.errorCount = 0
                });
                return Promise.resolve()
            } catch (Q) {
                return this.handleError(Q, A), Promise.reject(Q)
            }
        }
        handleError(A, Q) {
            this.errorCount++, this.fireError(A, Q, this.errorCount)
        }
        end() {}
    }
    x5.IPCMessageWriter = N52;
    class L52 extends ZL.AbstractMessageReader {
        constructor(A) {
            super();
            this.onData = new ZL.Emitter, A.on("close", () => this.fireClose), A.on("error", (Q) => this.fireError(Q)), A.on("message", (Q) => {
                this.onData.fire(Q)
            })
        }
        listen(A) {
            return this.onData.event(A)
        }
    }
    x5.PortMessageReader = L52;
    class O52 extends ZL.AbstractMessageWriter {
        constructor(A) {
            super();
            this.port = A, this.errorCount = 0, A.on("close", () => this.fireClose()), A.on("error", (Q) => this.fireError(Q))
        }
        write(A) {
            try {
                return this.port.postMessage(A), Promise.resolve()
            } catch (Q) {
                return this.handleError(Q, A), Promise.reject(Q)
            }
        }
        handleError(A, Q) {
            this.errorCount++, this.fireError(A, Q, this.errorCount)
        }
        end() {}
    }
    x5.PortMessageWriter = O52;
    class HKA extends ZL.ReadableStreamMessageReader {
        constructor(A, Q = "utf-8") {
            super((0, VKA.default)().stream.asReadableStream(A), Q)
        }
    }
    x5.SocketMessageReader = HKA;
    class DKA extends ZL.WriteableStreamMessageWriter {
        constructor(A, Q) {
            super((0, VKA.default)().stream.asWritableStream(A), Q);
            this.socket = A
        }
        dispose() {
            super.dispose(), this.socket.destroy()
        }
    }
    x5.SocketMessageWriter = DKA;
    class mZ0 extends ZL.ReadableStreamMessageReader {
        constructor(A, Q) {
            super((0, VKA.default)().stream.asReadableStream(A), Q)
        }
    }
    x5.StreamMessageReader = mZ0;
    class dZ0 extends ZL.WriteableStreamMessageWriter {
        constructor(A, Q) {
            super((0, VKA.default)().stream.asWritableStream(A), Q)
        }
    }
    x5.StreamMessageWriter = dZ0;
    var w52 = process.env.XDG_RUNTIME_DIR,
        G55 = new Map([
            ["linux", 107],
            ["darwin", 103]
        ]);

    function Z55() {
        let A = (0, B55.randomBytes)(21).toString("hex");
        if (process.platform === "win32") return `\\\\.\\pipe\\vscode-jsonrpc-${A}-sock`;
        let Q;
        if (w52) Q = U52.join(w52, `vscode-ipc-${A}.sock`);
        else Q = U52.join(Q55.tmpdir(), `vscode-${A}.sock`);
        let B = G55.get(process.platform);
        if (B !== void 0 && Q.length > B)(0, VKA.default)().console.warn(`WARNING: IPC handle "${Q}" is longer than ${B} characters.`);
        return Q
    }
    x5.generateRandomPipeName = Z55;

    function Y55(A, Q = "utf-8") {
        let B, G = new Promise((Z, Y) => {
            B = Z
        });
        return new Promise((Z, Y) => {
            let J = (0, Y71.createServer)((X) => {
                J.close(), B([new HKA(X, Q), new DKA(X, Q)])
            });
            J.on("error", Y), J.listen(A, () => {
                J.removeListener("error", Y), Z({
                    onConnected: () => {
                        return G
                    }
                })
            })
        })
    }
    x5.createClientPipeTransport = Y55;

    function J55(A, Q = "utf-8") {
        let B = (0, Y71.createConnection)(A);
        return [new HKA(B, Q), new DKA(B, Q)]
    }
    x5.createServerPipeTransport = J55;

    function X55(A, Q = "utf-8") {
        let B, G = new Promise((Z, Y) => {
            B = Z
        });
        return new Promise((Z, Y) => {
            let J = (0, Y71.createServer)((X) => {
                J.close(), B([new HKA(X, Q), new DKA(X, Q)])
            });
            J.on("error", Y), J.listen(A, "127.0.0.1", () => {
                J.removeListener("error", Y), Z({
                    onConnected: () => {
                        return G
                    }
                })
            })
        })
    }
    x5.createClientSocketTransport = X55;

    function I55(A, Q = "utf-8") {
        let B = (0, Y71.createConnection)(A, "127.0.0.1");
        return [new HKA(B, Q), new DKA(B, Q)]
    }
    x5.createServerSocketTransport = I55;

    function W55(A) {
        let Q = A;
        return Q.read !== void 0 && Q.addListener !== void 0
    }

    function K55(A) {
        let Q = A;
        return Q.write !== void 0 && Q.addListener !== void 0
    }

    function V55(A, Q, B, G) {
        if (!B) B = ZL.NullLogger;
        let Z = W55(A) ? new mZ0(A) : A,
            Y = K55(Q) ? new dZ0(Q) : Q;
        if (ZL.ConnectionStrategy.is(G)) G = {
            connectionStrategy: G
        };
        return (0, ZL.createMessageConnection)(Z, Y, B, G)
    }
    x5.createMessageConnection = V55
});
