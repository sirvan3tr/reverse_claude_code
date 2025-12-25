var SdQ = U((eAG, PdQ) => {
    var {
        isIP: jI8
    } = LA("node:net"), {
        lookup: TI8
    } = LA("node:dns"), PI8 = OoA(), {
        InvalidArgumentError: sGA,
        InformationalError: SI8
    } = o7(), _dQ = Math.pow(2, 31) - 1;
    class jdQ {
        #A = 0;
        #Q = 0;
        #B = new Map;
        dualStack = !0;
        affinity = null;
        lookup = null;
        pick = null;
        constructor(A) {
            this.#A = A.maxTTL, this.#Q = A.maxItems, this.dualStack = A.dualStack, this.affinity = A.affinity, this.lookup = A.lookup ?? this.#Z, this.pick = A.pick ?? this.#G
        }
        get full() {
            return this.#B.size === this.#Q
        }
        runLookup(A, Q, B) {
            let G = this.#B.get(A.hostname);
            if (G == null && this.full) {
                B(null, A.origin);
                return
            }
            let Z = {
                affinity: this.affinity,
                dualStack: this.dualStack,
                lookup: this.lookup,
                pick: this.pick,
                ...Q.dns,
                maxTTL: this.#A,
                maxItems: this.#Q
            };
            if (G == null) this.lookup(A, Z, (Y, J) => {
                if (Y || J == null || J.length === 0) {
                    B(Y ?? new SI8("No DNS entries found"));
                    return
                }
                this.setRecords(A, J);
                let X = this.#B.get(A.hostname),
                    I = this.pick(A, X, Z.affinity),
                    W;
                if (typeof I.port === "number") W = `:${I.port}`;
                else if (A.port !== "") W = `:${A.port}`;
                else W = "";
                B(null, `${A.protocol}//${I.family===6?`[${I.address}]`:I.address}${W}`)
            });
            else {
                let Y = this.pick(A, G, Z.affinity);
                if (Y == null) {
                    this.#B.delete(A.hostname), this.runLookup(A, Q, B);
                    return
                }
                let J;
                if (typeof Y.port === "number") J = `:${Y.port}`;
                else if (A.port !== "") J = `:${A.port}`;
                else J = "";
                B(null, `${A.protocol}//${Y.family===6?`[${Y.address}]`:Y.address}${J}`)
            }
        }
        #Z(A, Q, B) {
            TI8(A.hostname, {
                all: !0,
                family: this.dualStack === !1 ? this.affinity : 0,
                order: "ipv4first"
            }, (G, Z) => {
                if (G) return B(G);
                let Y = new Map;
                for (let J of Z) Y.set(`${J.address}:${J.family}`, J);
                B(null, Y.values())
            })
        }
        #G(A, Q, B) {
            let G = null,
                {
                    records: Z,
                    offset: Y
                } = Q,
                J;
            if (this.dualStack) {
                if (B == null)
                    if (Y == null || Y === _dQ) Q.offset = 0, B = 4;
                    else Q.offset++, B = (Q.offset & 1) === 1 ? 6 : 4;
                if (Z[B] != null && Z[B].ips.length > 0) J = Z[B];
                else J = Z[B === 4 ? 6 : 4]
            } else J = Z[B];
            if (J == null || J.ips.length === 0) return G;
            if (J.offset == null || J.offset === _dQ) J.offset = 0;
            else J.offset++;
            let X = J.offset % J.ips.length;
            if (G = J.ips[X] ?? null, G == null) return G;
            if (Date.now() - G.timestamp > G.ttl) return J.ips.splice(X, 1), this.pick(A, Q, B);
            return G
        }
        setRecords(A, Q) {
            let B = Date.now(),
                G = {
                    records: {
                        4: null,
                        6: null
                    }
                };
            for (let Z of Q) {
                if (Z.timestamp = B, typeof Z.ttl === "number") Z.ttl = Math.min(Z.ttl, this.#A);
                else Z.ttl = this.#A;
                let Y = G.records[Z.family] ?? {
                    ips: []
                };
                Y.ips.push(Z), G.records[Z.family] = Y
            }
            this.#B.set(A.hostname, G)
        }
        getHandler(A, Q) {
            return new TdQ(this, A, Q)
        }
    }
    class TdQ extends PI8 {
        #A = null;
        #Q = null;
        #B = null;
        #Z = null;
        #G = null;
        constructor(A, {
            origin: Q,
            handler: B,
            dispatch: G
        }, Z) {
            super(B);
            this.#G = Q, this.#Z = B, this.#Q = {
                ...Z
            }, this.#A = A, this.#B = G
        }
        onError(A) {
            switch (A.code) {
                case "ETIMEDOUT":
                case "ECONNREFUSED": {
                    if (this.#A.dualStack) {
                        this.#A.runLookup(this.#G, this.#Q, (Q, B) => {
                            if (Q) return this.#Z.onError(Q);
                            let G = {
                                ...this.#Q,
                                origin: B
                            };
                            this.#B(G, this)
                        });
                        return
                    }
                    this.#Z.onError(A);
                    return
                }
                case "ENOTFOUND":
                    this.#A.deleteRecord(this.#G);
                default:
                    this.#Z.onError(A);
                    break
            }
        }
    }
    PdQ.exports = (A) => {
        if (A?.maxTTL != null && (typeof A?.maxTTL !== "number" || A?.maxTTL < 0)) throw new sGA("Invalid maxTTL. Must be a positive number");
        if (A?.maxItems != null && (typeof A?.maxItems !== "number" || A?.maxItems < 1)) throw new sGA("Invalid maxItems. Must be a positive number and greater than zero");
        if (A?.affinity != null && A?.affinity !== 4 && A?.affinity !== 6) throw new sGA("Invalid affinity. Must be either 4 or 6");
        if (A?.dualStack != null && typeof A?.dualStack !== "boolean") throw new sGA("Invalid dualStack. Must be a boolean");
        if (A?.lookup != null && typeof A?.lookup !== "function") throw new sGA("Invalid lookup. Must be a function");
        if (A?.pick != null && typeof A?.pick !== "function") throw new sGA("Invalid pick. Must be a function");
        let Q = A?.dualStack ?? !0,
            B;
        if (Q) B = A?.affinity ?? null;
        else B = A?.affinity ?? 4;
        let G = {
                maxTTL: A?.maxTTL ?? 1e4,
                lookup: A?.lookup ?? null,
                pick: A?.pick ?? null,
                dualStack: Q,
                affinity: B,
                maxItems: A?.maxItems ?? 1 / 0
            },
            Z = new jdQ(G);
        return (Y) => {
            return function(X, I) {
                let W = X.origin.constructor === URL ? X.origin : new URL(X.origin);
                if (jI8(W.hostname) !== 0) return Y(X, I);
                return Z.runLookup(W, X, (K, V) => {
                    if (K) return I.onError(K);
                    let H = null;
                    H = {
                        ...X,
                        servername: W.hostname,
                        origin: V,
                        headers: {
                            host: W.hostname,
                            ...X.headers
                        }
                    }, Y(H, Z.getHandler({
                        origin: W,
                        dispatch: Y,
                        handler: I
                    }, X))
                }), !0
            }
        }
    }
});
