var PA4, lU1, JmA, Kj = (A) => {
        return A = A.toLowerCase(), (Q) => JmA(Q) === A
    },
    XmA = (A) => (Q) => typeof Q === A,
    u3A, UzA, RAQ, yA4, pq, _AQ, ImA = (A) => A !== null && typeof A === "object",
    vA4 = (A) => A === !0 || A === !1,
    YmA = (A) => {
        if (JmA(A) !== "object") return !1;
        let Q = lU1(A);
        return (Q === null || Q === Object.prototype || Object.getPrototypeOf(Q) === null) && !(Symbol.toStringTag in A) && !(Symbol.iterator in A)
    },
    kA4, bA4, fA4, hA4, gA4 = (A) => ImA(A) && pq(A.pipe),
    uA4 = (A) => {
        let Q;
        return A && (typeof FormData === "function" && A instanceof FormData || pq(A.append) && ((Q = JmA(A)) === "formdata" || Q === "object" && pq(A.toString) && A.toString() === "[object FormData]"))
    },
    mA4, dA4, pA4, cA4, lA4, iA4 = (A) => A.trim ? A.trim() : A.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
    We, TAQ = (A) => !UzA(A) && A !== We,
    nA4 = (A, Q, B, {
        allOwnKeys: G
    } = {}) => {
        return wzA(Q, (Z, Y) => {
            if (B && pq(Z)) A[Y] = $zA(Z, B);
            else A[Y] = Z
        }, {
            allOwnKeys: G
        }), A
    },
    aA4 = (A) => {
        if (A.charCodeAt(0) === 65279) A = A.slice(1);
        return A
    },
    oA4 = (A, Q, B, G) => {
        A.prototype = Object.create(Q.prototype, G), A.prototype.constructor = A, Object.defineProperty(A, "super", {
            value: Q.prototype
        }), B && Object.assign(A.prototype, B)
    },
    rA4 = (A, Q, B, G) => {
        let Z, Y, J, X = {};
        if (Q = Q || {}, A == null) return Q;
        do {
            Z = Object.getOwnPropertyNames(A), Y = Z.length;
            while (Y-- > 0)
                if (J = Z[Y], (!G || G(J, A, Q)) && !X[J]) Q[J] = A[J], X[J] = !0;
            A = B !== !1 && lU1(A)
        } while (A && (!B || B(A, Q)) && A !== Object.prototype);
        return Q
    },
    sA4 = (A, Q, B) => {
        if (A = String(A), B === void 0 || B > A.length) B = A.length;
        B -= Q.length;
        let G = A.indexOf(Q, B);
        return G !== -1 && G === B
    },
    tA4 = (A) => {
        if (!A) return null;
        if (u3A(A)) return A;
        let Q = A.length;
        if (!_AQ(Q)) return null;
        let B = Array(Q);
        while (Q-- > 0) B[Q] = A[Q];
        return B
    },
    eA4, A14 = (A, Q) => {
        let G = (A && A[Symbol.iterator]).call(A),
            Z;
        while ((Z = G.next()) && !Z.done) {
            let Y = Z.value;
            Q.call(A, Y[0], Y[1])
        }
    },
    Q14 = (A, Q) => {
        let B, G = [];
        while ((B = A.exec(Q)) !== null) G.push(B);
        return G
    },
    B14, G14 = (A) => {
        return A.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(B, G, Z) {
            return G.toUpperCase() + Z
        })
    },
    MAQ, Z14, PAQ = (A, Q) => {
        let B = Object.getOwnPropertyDescriptors(A),
            G = {};
        wzA(B, (Z, Y) => {
            let J;
            if ((J = Q(Z, Y, A)) !== !1) G[Y] = J || Z
        }), Object.defineProperties(A, G)
    },
    Y14 = (A) => {
        PAQ(A, (Q, B) => {
            if (pq(A) && ["arguments", "caller", "callee"].indexOf(B) !== -1) return !1;
            let G = A[B];
            if (!pq(G)) return;
            if (Q.enumerable = !1, "writable" in Q) {
                Q.writable = !1;
                return
            }
            if (!Q.set) Q.set = () => {
                throw Error("Can not rewrite read-only method '" + B + "'")
            }
        })
    },
    J14 = (A, Q) => {
        let B = {},
            G = (Z) => {
                Z.forEach((Y) => {
                    B[Y] = !0
                })
            };
        return u3A(A) ? G(A) : G(String(A).split(Q)), B
    },
    X14 = () => {},
    I14 = (A, Q) => {
        return A != null && Number.isFinite(A = +A) ? A : Q
    },
    K14 = (A) => {
        let Q = [, , , , , , , , , , ],
            B = (G, Z) => {
                if (ImA(G)) {
                    if (Q.indexOf(G) >= 0) return;
                    if (!("toJSON" in G)) {
                        Q[Z] = G;
                        let Y = u3A(G) ? [] : {};
                        return wzA(G, (J, X) => {
                            let I = B(J, Z + 1);
                            !UzA(I) && (Y[X] = I)
                        }), Q[Z] = void 0, Y
                    }
                }
                return G
            };
        return B(A, 0)
    },
    V14, H14 = (A) => A && (ImA(A) || pq(A)) && pq(A.then) && pq(A.catch),
    SAQ, D14, o1;
