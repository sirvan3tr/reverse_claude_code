var gcQ = U((O1G, hcQ) => {
    var {
        createInflateRaw: AH8,
        Z_DEFAULT_WINDOWBITS: QH8
    } = LA("node:zlib"), {
        isValidClientWindowBits: BH8
    } = ZqA(), GH8 = Buffer.from([0, 0, 255, 255]), eoA = Symbol("kBuffer"), ArA = Symbol("kLength");
    class fcQ {
        #A;
        #Q = {};
        constructor(A) {
            this.#Q.serverNoContextTakeover = A.has("server_no_context_takeover"), this.#Q.serverMaxWindowBits = A.get("server_max_window_bits")
        }
        decompress(A, Q, B) {
            if (!this.#A) {
                let G = QH8;
                if (this.#Q.serverMaxWindowBits) {
                    if (!BH8(this.#Q.serverMaxWindowBits)) {
                        B(Error("Invalid server_max_window_bits"));
                        return
                    }
                    G = Number.parseInt(this.#Q.serverMaxWindowBits)
                }
                this.#A = AH8({
                    windowBits: G
                }), this.#A[eoA] = [], this.#A[ArA] = 0, this.#A.on("data", (Z) => {
                    this.#A[eoA].push(Z), this.#A[ArA] += Z.length
                }), this.#A.on("error", (Z) => {
                    this.#A = null, B(Z)
                })
            }
            if (this.#A.write(A), Q) this.#A.write(GH8);
            this.#A.flush(() => {
                let G = Buffer.concat(this.#A[eoA], this.#A[ArA]);
                this.#A[eoA].length = 0, this.#A[ArA] = 0, B(null, G)
            })
        }
    }
    hcQ.exports = {
        PerMessageDeflate: fcQ
    }
});
