class N30 {
    constructor(A) {
        if (this._readBuffer = new DTA, this._stderrStream = null, this._serverParams = A, A.stderr === "pipe" || A.stderr === "overlapped") this._stderrStream = new zr3
    }
    async start() {
        if (this._process) throw Error("StdioClientTransport already started! If using Client class, note that connect() calls start() automatically.");
        return new Promise((A, Q) => {
            var B, G, Z, Y, J;
            if (this._process = oeB.default(this._serverParams.command, (B = this._serverParams.args) !== null && B !== void 0 ? B : [], {
                    env: {
                        ...$r3(),
                        ...this._serverParams.env
                    },
                    stdio: ["pipe", "pipe", (G = this._serverParams.stderr) !== null && G !== void 0 ? G : "inherit"],
                    shell: !1,
                    windowsHide: K81.platform === "win32" && Ur3(),
                    cwd: this._serverParams.cwd
                }), this._process.on("error", (X) => {
                    var I;
                    Q(X), (I = this.onerror) === null || I === void 0 || I.call(this, X)
                }), this._process.on("spawn", () => {
                    A()
                }), this._process.on("close", (X) => {
                    var I;
                    this._process = void 0, (I = this.onclose) === null || I === void 0 || I.call(this)
                }), (Z = this._process.stdin) === null || Z === void 0 || Z.on("error", (X) => {
                    var I;
                    (I = this.onerror) === null || I === void 0 || I.call(this, X)
                }), (Y = this._process.stdout) === null || Y === void 0 || Y.on("data", (X) => {
                    this._readBuffer.append(X), this.processReadBuffer()
                }), (J = this._process.stdout) === null || J === void 0 || J.on("error", (X) => {
                    var I;
                    (I = this.onerror) === null || I === void 0 || I.call(this, X)
                }), this._stderrStream && this._process.stderr) this._process.stderr.pipe(this._stderrStream)
        })
    }
    get stderr() {
        var A, Q;
        if (this._stderrStream) return this._stderrStream;
        return (Q = (A = this._process) === null || A === void 0 ? void 0 : A.stderr) !== null && Q !== void 0 ? Q : null
    }
    get pid() {
        var A, Q;
        return (Q = (A = this._process) === null || A === void 0 ? void 0 : A.pid) !== null && Q !== void 0 ? Q : null
    }
    processReadBuffer() {
        var A, Q;
        while (!0) try {
            let B = this._readBuffer.readMessage();
            if (B === null) break;
            (A = this.onmessage) === null || A === void 0 || A.call(this, B)
        } catch (B) {
            (Q = this.onerror) === null || Q === void 0 || Q.call(this, B)
        }
    }
    async close() {
        var A;
        if (this._process) {
            let Q = this._process;
            this._process = void 0;
            let B = new Promise((G) => {
                Q.once("close", () => {
                    G()
                })
            });
            try {
                (A = Q.stdin) === null || A === void 0 || A.end()
            } catch (G) {}
            if (await Promise.race([B, new Promise((G) => setTimeout(G, 2000).unref())]), Q.exitCode === null) {
                try {
                    Q.kill("SIGTERM")
                } catch (G) {}
                await Promise.race([B, new Promise((G) => setTimeout(G, 2000).unref())])
            }
            if (Q.exitCode === null) try {
                Q.kill("SIGKILL")
            } catch (G) {}
        }
        this._readBuffer.clear()
    }
    send(A) {
        return new Promise((Q) => {
            var B;
            if (!((B = this._process) === null || B === void 0 ? void 0 : B.stdin)) throw Error("Not connected");
            let G = W81(A);
            if (this._process.stdin.write(G)) Q();
            else this._process.stdin.once("drain", Q)
        })
    }
}

