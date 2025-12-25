var tF2 = U((sF2) => {
    Object.defineProperty(sF2, "t", {
        value: !0
    });
    class JI0 {
        constructor(A, Q, B = 1) {
            this.i = void 0, this.h = void 0, this.o = void 0, this.u = A, this.l = Q, this.p = B
        }
        I() {
            let A = this,
                Q = A.o.o === A;
            if (Q && A.p === 1) A = A.h;
            else if (A.i) {
                A = A.i;
                while (A.h) A = A.h
            } else {
                if (Q) return A.o;
                let B = A.o;
                while (B.i === A) A = B, B = A.o;
                A = B
            }
            return A
        }
        B() {
            let A = this;
            if (A.h) {
                A = A.h;
                while (A.i) A = A.i;
                return A
            } else {
                let Q = A.o;
                while (Q.h === A) A = Q, Q = A.o;
                if (A.h !== Q) return Q;
                else return A
            }
        }
        _() {
            let A = this.o,
                Q = this.h,
                B = Q.i;
            if (A.o === this) A.o = Q;
            else if (A.i === this) A.i = Q;
            else A.h = Q;
            if (Q.o = A, Q.i = this, this.o = Q, this.h = B, B) B.o = this;
            return Q
        }
        g() {
            let A = this.o,
                Q = this.i,
                B = Q.h;
            if (A.o === this) A.o = Q;
            else if (A.i === this) A.i = Q;
            else A.h = Q;
            if (Q.o = A, Q.h = this, this.o = Q, this.i = B, B) B.o = this;
            return Q
        }
    }
    class cF2 extends JI0 {
        constructor() {
            super(...arguments);
            this.M = 1
        }
        _() {
            let A = super._();
            return this.O(), A.O(), A
        }
        g() {
            let A = super.g();
            return this.O(), A.O(), A
        }
        O() {
            if (this.M = 1, this.i) this.M += this.i.M;
            if (this.h) this.M += this.h.M
        }
    }
    class lF2 {
        constructor(A = 0) {
            this.iteratorType = A
        }
        equals(A) {
            return this.T === A.T
        }
    }
    class iF2 {
        constructor() {
            this.m = 0
        }
        get length() {
            return this.m
        }
        size() {
            return this.m
        }
        empty() {
            return this.m === 0
        }
    }
    class nF2 extends iF2 {}

    function G9A() {
        throw RangeError("Iterator access denied!")
    }
    class aF2 extends nF2 {
        constructor(A = function(B, G) {
            if (B < G) return -1;
            if (B > G) return 1;
            return 0
        }, Q = !1) {
            super();
            this.v = void 0, this.A = A, this.enableIndex = Q, this.N = Q ? cF2 : JI0, this.C = new this.N
        }
        R(A, Q) {
            let B = this.C;
            while (A) {
                let G = this.A(A.u, Q);
                if (G < 0) A = A.h;
                else if (G > 0) B = A, A = A.i;
                else return A
            }
            return B
        }
        K(A, Q) {
            let B = this.C;
            while (A)
                if (this.A(A.u, Q) <= 0) A = A.h;
                else B = A, A = A.i;
            return B
        }
        L(A, Q) {
            let B = this.C;
            while (A) {
                let G = this.A(A.u, Q);
                if (G < 0) B = A, A = A.h;
                else if (G > 0) A = A.i;
                else return A
            }
            return B
        }
        k(A, Q) {
            let B = this.C;
            while (A)
                if (this.A(A.u, Q) < 0) B = A, A = A.h;
                else A = A.i;
            return B
        }
        P(A) {
            while (!0) {
                let Q = A.o;
                if (Q === this.C) return;
                if (A.p === 1) {
                    A.p = 0;
                    return
                }
                if (A === Q.i) {
                    let B = Q.h;
                    if (B.p === 1)
                        if (B.p = 0, Q.p = 1, Q === this.v) this.v = Q._();
                        else Q._();
                    else if (B.h && B.h.p === 1) {
                        if (B.p = Q.p, Q.p = 0, B.h.p = 0, Q === this.v) this.v = Q._();
                        else Q._();
                        return
                    } else if (B.i && B.i.p === 1) B.p = 1, B.i.p = 0, B.g();
                    else B.p = 1, A = Q
                } else {
                    let B = Q.i;
                    if (B.p === 1)
                        if (B.p = 0, Q.p = 1, Q === this.v) this.v = Q.g();
                        else Q.g();
                    else if (B.i && B.i.p === 1) {
                        if (B.p = Q.p, Q.p = 0, B.i.p = 0, Q === this.v) this.v = Q.g();
                        else Q.g();
                        return
                    } else if (B.h && B.h.p === 1) B.p = 1, B.h.p = 0, B._();
                    else B.p = 1, A = Q
                }
            }
        }
        S(A) {
            if (this.m === 1) {
                this.clear();
                return
            }
            let Q = A;
            while (Q.i || Q.h) {
                if (Q.h) {
                    Q = Q.h;
                    while (Q.i) Q = Q.i
                } else Q = Q.i;
                let G = A.u;
                A.u = Q.u, Q.u = G;
                let Z = A.l;
                A.l = Q.l, Q.l = Z, A = Q
            }
            if (this.C.i === Q) this.C.i = Q.o;
            else if (this.C.h === Q) this.C.h = Q.o;
            this.P(Q);
            let B = Q.o;
            if (Q === B.i) B.i = void 0;
            else B.h = void 0;
            if (this.m -= 1, this.v.p = 0, this.enableIndex)
                while (B !== this.C) B.M -= 1, B = B.o
        }
        U(A) {
            let Q = typeof A === "number" ? A : void 0,
                B = typeof A === "function" ? A : void 0,
                G = typeof A > "u" ? [] : void 0,
                Z = 0,
                Y = this.v,
                J = [];
            while (J.length || Y)
                if (Y) J.push(Y), Y = Y.i;
                else {
                    if (Y = J.pop(), Z === Q) return Y;
                    G && G.push(Y), B && B(Y, Z, this), Z += 1, Y = Y.h
                } return G
        }
        j(A) {
            while (!0) {
                let Q = A.o;
                if (Q.p === 0) return;
                let B = Q.o;
                if (Q === B.i) {
                    let G = B.h;
                    if (G && G.p === 1) {
                        if (G.p = Q.p = 0, B === this.v) return;
                        B.p = 1, A = B;
                        continue
                    } else if (A === Q.h) {
                        if (A.p = 0, A.i) A.i.o = Q;
                        if (A.h) A.h.o = B;
                        if (Q.h = A.i, B.i = A.h, A.i = Q, A.h = B, B === this.v) this.v = A, this.C.o = A;
                        else {
                            let Z = B.o;
                            if (Z.i === B) Z.i = A;
                            else Z.h = A
                        }
                        A.o = B.o, Q.o = A, B.o = A, B.p = 1
                    } else {
                        if (Q.p = 0, B === this.v) this.v = B.g();
                        else B.g();
                        B.p = 1;
                        return
                    }
                } else {
                    let G = B.i;
                    if (G && G.p === 1) {
                        if (G.p = Q.p = 0, B === this.v) return;
                        B.p = 1, A = B;
                        continue
                    } else if (A === Q.i) {
                        if (A.p = 0, A.i) A.i.o = B;
                        if (A.h) A.h.o = Q;
                        if (B.h = A.i, Q.i = A.h, A.i = B, A.h = Q, B === this.v) this.v = A, this.C.o = A;
                        else {
                            let Z = B.o;
                            if (Z.i === B) Z.i = A;
                            else Z.h = A
                        }
                        A.o = B.o, Q.o = A, B.o = A, B.p = 1
                    } else {
                        if (Q.p = 0, B === this.v) this.v = B._();
                        else B._();
                        B.p = 1;
                        return
                    }
                }
                if (this.enableIndex) Q.O(), B.O(), A.O();
                return
            }
        }
        q(A, Q, B) {
            if (this.v === void 0) return this.m += 1, this.v = new this.N(A, Q, 0), this.v.o = this.C, this.C.o = this.C.i = this.C.h = this.v, this.m;
            let G, Z = this.C.i,
                Y = this.A(Z.u, A);
            if (Y === 0) return Z.l = Q, this.m;
            else if (Y > 0) Z.i = new this.N(A, Q), Z.i.o = Z, G = Z.i, this.C.i = G;
            else {
                let J = this.C.h,
                    X = this.A(J.u, A);
                if (X === 0) return J.l = Q, this.m;
                else if (X < 0) J.h = new this.N(A, Q), J.h.o = J, G = J.h, this.C.h = G;
                else {
                    if (B !== void 0) {
                        let I = B.T;
                        if (I !== this.C) {
                            let W = this.A(I.u, A);
                            if (W === 0) return I.l = Q, this.m;
                            else if (W > 0) {
                                let K = I.I(),
                                    V = this.A(K.u, A);
                                if (V === 0) return K.l = Q, this.m;
                                else if (V < 0)
                                    if (G = new this.N(A, Q), K.h === void 0) K.h = G, G.o = K;
                                    else I.i = G, G.o = I
                            }
                        }
                    }
                    if (G === void 0) {
                        G = this.v;
                        while (!0) {
                            let I = this.A(G.u, A);
                            if (I > 0) {
                                if (G.i === void 0) {
                                    G.i = new this.N(A, Q), G.i.o = G, G = G.i;
                                    break
                                }
                                G = G.i
                            } else if (I < 0) {
                                if (G.h === void 0) {
                                    G.h = new this.N(A, Q), G.h.o = G, G = G.h;
                                    break
                                }
                                G = G.h
                            } else return G.l = Q, this.m
                        }
                    }
                }
            }
            if (this.enableIndex) {
                let J = G.o;
                while (J !== this.C) J.M += 1, J = J.o
            }
            return this.j(G), this.m += 1, this.m
        }
        H(A, Q) {
            while (A) {
                let B = this.A(A.u, Q);
                if (B < 0) A = A.h;
                else if (B > 0) A = A.i;
                else return A
            }
            return A || this.C
        }
        clear() {
            this.m = 0, this.v = void 0, this.C.o = void 0, this.C.i = this.C.h = void 0
        }
        updateKeyByIterator(A, Q) {
            let B = A.T;
            if (B === this.C) G9A();
            if (this.m === 1) return B.u = Q, !0;
            let G = B.B().u;
            if (B === this.C.i) {
                if (this.A(G, Q) > 0) return B.u = Q, !0;
                return !1
            }
            let Z = B.I().u;
            if (B === this.C.h) {
                if (this.A(Z, Q) < 0) return B.u = Q, !0;
                return !1
            }
            if (this.A(Z, Q) >= 0 || this.A(G, Q) <= 0) return !1;
            return B.u = Q, !0
        }
        eraseElementByPos(A) {
            if (A < 0 || A > this.m - 1) throw RangeError();
            let Q = this.U(A);
            return this.S(Q), this.m
        }
        eraseElementByKey(A) {
            if (this.m === 0) return !1;
            let Q = this.H(this.v, A);
            if (Q === this.C) return !1;
            return this.S(Q), !0
        }
        eraseElementByIterator(A) {
            let Q = A.T;
            if (Q === this.C) G9A();
            let B = Q.h === void 0;
            if (A.iteratorType === 0) {
                if (B) A.next()
            } else if (!B || Q.i === void 0) A.next();
            return this.S(Q), A
        }
        getHeight() {
            if (this.m === 0) return 0;

            function A(Q) {
                if (!Q) return 0;
                return Math.max(A(Q.i), A(Q.h)) + 1
            }
            return A(this.v)
        }
    }
    class oF2 extends lF2 {
        constructor(A, Q, B) {
            super(B);
            if (this.T = A, this.C = Q, this.iteratorType === 0) this.pre = function() {
                if (this.T === this.C.i) G9A();
                return this.T = this.T.I(), this
            }, this.next = function() {
                if (this.T === this.C) G9A();
                return this.T = this.T.B(), this
            };
            else this.pre = function() {
                if (this.T === this.C.h) G9A();
                return this.T = this.T.B(), this
            }, this.next = function() {
                if (this.T === this.C) G9A();
                return this.T = this.T.I(), this
            }
        }
        get index() {
            let A = this.T,
                Q = this.C.o;
            if (A === this.C) {
                if (Q) return Q.M - 1;
                return 0
            }
            let B = 0;
            if (A.i) B += A.i.M;
            while (A !== Q) {
                let G = A.o;
                if (A === G.h) {
                    if (B += 1, G.i) B += G.i.M
                }
                A = G
            }
            return B
        }
        isAccessible() {
            return this.T !== this.C
        }
    }
    class dP extends oF2 {
        constructor(A, Q, B, G) {
            super(A, Q, G);
            this.container = B
        }
        get pointer() {
            if (this.T === this.C) G9A();
            let A = this;
            return new Proxy([], {
                get(Q, B) {
                    if (B === "0") return A.T.u;
                    else if (B === "1") return A.T.l;
                    return Q[0] = A.T.u, Q[1] = A.T.l, Q[B]
                },
                set(Q, B, G) {
                    if (B !== "1") throw TypeError("prop must be 1");
                    return A.T.l = G, !0
                }
            })
        }
        copy() {
            return new dP(this.T, this.C, this.container, this.iteratorType)
        }
    }
    class rF2 extends aF2 {
        constructor(A = [], Q, B) {
            super(Q, B);
            let G = this;
            A.forEach(function(Z) {
                G.setElement(Z[0], Z[1])
            })
        }
        begin() {
            return new dP(this.C.i || this.C, this.C, this)
        }
        end() {
            return new dP(this.C, this.C, this)
        }
        rBegin() {
            return new dP(this.C.h || this.C, this.C, this, 1)
        }
        rEnd() {
            return new dP(this.C, this.C, this, 1)
        }
        front() {
            if (this.m === 0) return;
            let A = this.C.i;
            return [A.u, A.l]
        }
        back() {
            if (this.m === 0) return;
            let A = this.C.h;
            return [A.u, A.l]
        }
        lowerBound(A) {
            let Q = this.R(this.v, A);
            return new dP(Q, this.C, this)
        }
        upperBound(A) {
            let Q = this.K(this.v, A);
            return new dP(Q, this.C, this)
        }
        reverseLowerBound(A) {
            let Q = this.L(this.v, A);
            return new dP(Q, this.C, this)
        }
        reverseUpperBound(A) {
            let Q = this.k(this.v, A);
            return new dP(Q, this.C, this)
        }
        forEach(A) {
            this.U(function(Q, B, G) {
                A([Q.u, Q.l], B, G)
            })
        }
        setElement(A, Q, B) {
            return this.q(A, Q, B)
        }
        getElementByPos(A) {
            if (A < 0 || A > this.m - 1) throw RangeError();
            let Q = this.U(A);
            return [Q.u, Q.l]
        }
        find(A) {
            let Q = this.H(this.v, A);
            return new dP(Q, this.C, this)
        }
        getElementByKey(A) {
            return this.H(this.v, A).l
        }
        union(A) {
            let Q = this;
            return A.forEach(function(B) {
                Q.setElement(B[0], B[1])
            }), this.m
        }*[Symbol.iterator]() {
            let A = this.m,
                Q = this.U();
            for (let B = 0; B < A; ++B) {
                let G = Q[B];
                yield [G.u, G.l]
            }
        }
    }
    sF2.OrderedMap = rF2
});
