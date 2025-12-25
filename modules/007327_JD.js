var JD = U((rD2) => {
    Object.defineProperty(rD2, "__esModule", {
        value: !0
    });
    rD2.Metadata = void 0;
    var sE5 = eZ(),
        tE5 = E3(),
        eE5 = dG1(),
        Az5 = /^[:0-9a-z_.-]+$/,
        Qz5 = /^[ -~]*$/;

    function Bz5(A) {
        return Az5.test(A)
    }

    function Gz5(A) {
        return Qz5.test(A)
    }

    function oD2(A) {
        return A.endsWith("-bin")
    }

    function Zz5(A) {
        return !A.startsWith("grpc-")
    }

    function pG1(A) {
        return A.toLowerCase()
    }

    function aD2(A, Q) {
        if (!Bz5(A)) throw Error('Metadata key "' + A + '" contains illegal characters');
        if (Q !== null && Q !== void 0)
            if (oD2(A)) {
                if (!Buffer.isBuffer(Q)) throw Error("keys that end with '-bin' must have Buffer values")
            } else {
                if (Buffer.isBuffer(Q)) throw Error("keys that don't end with '-bin' must have String values");
                if (!Gz5(Q)) throw Error('Metadata string value "' + Q + '" contains illegal characters')
            }
    }
    class cG1 {
        constructor(A = {}) {
            this.internalRepr = new Map, this.opaqueData = new Map, this.options = A
        }
        set(A, Q) {
            A = pG1(A), aD2(A, Q), this.internalRepr.set(A, [Q])
        }
        add(A, Q) {
            A = pG1(A), aD2(A, Q);
            let B = this.internalRepr.get(A);
            if (B === void 0) this.internalRepr.set(A, [Q]);
            else B.push(Q)
        }
        remove(A) {
            A = pG1(A), this.internalRepr.delete(A)
        }
        get(A) {
            return A = pG1(A), this.internalRepr.get(A) || []
        }
        getMap() {
            let A = {};
            for (let [Q, B] of this.internalRepr)
                if (B.length > 0) {
                    let G = B[0];
                    A[Q] = Buffer.isBuffer(G) ? Buffer.from(G) : G
                } return A
        }
        clone() {
            let A = new cG1(this.options),
                Q = A.internalRepr;
            for (let [B, G] of this.internalRepr) {
                let Z = G.map((Y) => {
                    if (Buffer.isBuffer(Y)) return Buffer.from(Y);
                    else return Y
                });
                Q.set(B, Z)
            }
            return A
        }
        merge(A) {
            for (let [Q, B] of A.internalRepr) {
                let G = (this.internalRepr.get(Q) || []).concat(B);
                this.internalRepr.set(Q, G)
            }
        }
        setOptions(A) {
            this.options = A
        }
        getOptions() {
            return this.options
        }
        toHttp2Headers() {
            let A = {};
            for (let [Q, B] of this.internalRepr) {
                if (Q.startsWith(":")) continue;
                A[Q] = B.map(Yz5)
            }
            return A
        }
        toJSON() {
            let A = {};
            for (let [Q, B] of this.internalRepr) A[Q] = B;
            return A
        }
        setOpaque(A, Q) {
            this.opaqueData.set(A, Q)
        }
        getOpaque(A) {
            return this.opaqueData.get(A)
        }
        static fromHttp2Headers(A) {
            let Q = new cG1;
            for (let B of Object.keys(A)) {
                if (B.charAt(0) === ":") continue;
                let G = A[B];
                try {
                    if (oD2(B)) {
                        if (Array.isArray(G)) G.forEach((Z) => {
                            Q.add(B, Buffer.from(Z, "base64"))
                        });
                        else if (G !== void 0)
                            if (Zz5(B)) G.split(",").forEach((Z) => {
                                Q.add(B, Buffer.from(Z.trim(), "base64"))
                            });
                            else Q.add(B, Buffer.from(G, "base64"))
                    } else if (Array.isArray(G)) G.forEach((Z) => {
                        Q.add(B, Z)
                    });
                    else if (G !== void 0) Q.add(B, G)
                } catch (Z) {
                    let Y = `Failed to add metadata entry ${B}: ${G}. ${(0,eE5.getErrorMessage)(Z)}. For more information see https://github.com/grpc/grpc-node/issues/1173`;
                    (0, sE5.log)(tE5.LogVerbosity.ERROR, Y)
                }
            }
            return Q
        }
    }
    rD2.Metadata = cG1;
    var Yz5 = (A) => {
        return Buffer.isBuffer(A) ? A.toString("base64") : A
    }
});
