var cwA = U((dAG, dmQ) => {
    var {
        MockNotMatchedError: sAA
    } = wh1(), {
        kDispatches: EoA,
        kMockAgent: _X8,
        kOriginalDispatch: jX8,
        kOrigin: TX8,
        kGetNetConnect: PX8
    } = rGA(), {
        buildURL: SX8
    } = N3(), {
        STATUS_CODES: xX8
    } = LA("node:http"), {
        types: {
            isPromise: yX8
        }
    } = LA("node:util");

    function Qg(A, Q) {
        if (typeof A === "string") return A === Q;
        if (A instanceof RegExp) return A.test(Q);
        if (typeof A === "function") return A(Q) === !0;
        return !1
    }

    function ymQ(A) {
        return Object.fromEntries(Object.entries(A).map(([Q, B]) => {
            return [Q.toLocaleLowerCase(), B]
        }))
    }

    function vmQ(A, Q) {
        if (Array.isArray(A)) {
            for (let B = 0; B < A.length; B += 2)
                if (A[B].toLocaleLowerCase() === Q.toLocaleLowerCase()) return A[B + 1];
            return
        } else if (typeof A.get === "function") return A.get(Q);
        else return ymQ(A)[Q.toLocaleLowerCase()]
    }

    function Lh1(A) {
        let Q = A.slice(),
            B = [];
        for (let G = 0; G < Q.length; G += 2) B.push([Q[G], Q[G + 1]]);
        return Object.fromEntries(B)
    }

    function kmQ(A, Q) {
        if (typeof A.headers === "function") {
            if (Array.isArray(Q)) Q = Lh1(Q);
            return A.headers(Q ? ymQ(Q) : {})
        }
        if (typeof A.headers > "u") return !0;
        if (typeof Q !== "object" || typeof A.headers !== "object") return !1;
        for (let [B, G] of Object.entries(A.headers)) {
            let Z = vmQ(Q, B);
            if (!Qg(G, Z)) return !1
        }
        return !0
    }

    function xmQ(A) {
        if (typeof A !== "string") return A;
        let Q = A.split("?");
        if (Q.length !== 2) return A;
        let B = new URLSearchParams(Q.pop());
        return B.sort(), [...Q, B.toString()].join("?")
    }

    function vX8(A, {
        path: Q,
        method: B,
        body: G,
        headers: Z
    }) {
        let Y = Qg(A.path, Q),
            J = Qg(A.method, B),
            X = typeof A.body < "u" ? Qg(A.body, G) : !0,
            I = kmQ(A, Z);
        return Y && J && X && I
    }

    function bmQ(A) {
        if (Buffer.isBuffer(A)) return A;
        else if (A instanceof Uint8Array) return A;
        else if (A instanceof ArrayBuffer) return A;
        else if (typeof A === "object") return JSON.stringify(A);
        else return A.toString()
    }

    function fmQ(A, Q) {
        let B = Q.query ? SX8(Q.path, Q.query) : Q.path,
            G = typeof B === "string" ? xmQ(B) : B,
            Z = A.filter(({
                consumed: Y
            }) => !Y).filter(({
                path: Y
            }) => Qg(xmQ(Y), G));
        if (Z.length === 0) throw new sAA(`Mock dispatch not matched for path '${G}'`);
        if (Z = Z.filter(({
                method: Y
            }) => Qg(Y, Q.method)), Z.length === 0) throw new sAA(`Mock dispatch not matched for method '${Q.method}' on path '${G}'`);
        if (Z = Z.filter(({
                body: Y
            }) => typeof Y < "u" ? Qg(Y, Q.body) : !0), Z.length === 0) throw new sAA(`Mock dispatch not matched for body '${Q.body}' on path '${G}'`);
        if (Z = Z.filter((Y) => kmQ(Y, Q.headers)), Z.length === 0) {
            let Y = typeof Q.headers === "object" ? JSON.stringify(Q.headers) : Q.headers;
            throw new sAA(`Mock dispatch not matched for headers '${Y}' on path '${G}'`)
        }
        return Z[0]
    }

    function kX8(A, Q, B) {
        let G = {
                timesInvoked: 0,
                times: 1,
                persist: !1,
                consumed: !1
            },
            Z = typeof B === "function" ? {
                callback: B
            } : {
                ...B
            },
            Y = {
                ...G,
                ...Q,
                pending: !0,
                data: {
                    error: null,
                    ...Z
                }
            };
        return A.push(Y), Y
    }

    function qh1(A, Q) {
        let B = A.findIndex((G) => {
            if (!G.consumed) return !1;
            return vX8(G, Q)
        });
        if (B !== -1) A.splice(B, 1)
    }

    function hmQ(A) {
        let {
            path: Q,
            method: B,
            body: G,
            headers: Z,
            query: Y
        } = A;
        return {
            path: Q,
            method: B,
            body: G,
            headers: Z,
            query: Y
        }
    }

    function Nh1(A) {
        let Q = Object.keys(A),
            B = [];
        for (let G = 0; G < Q.length; ++G) {
            let Z = Q[G],
                Y = A[Z],
                J = Buffer.from(`${Z}`);
            if (Array.isArray(Y))
                for (let X = 0; X < Y.length; ++X) B.push(J, Buffer.from(`${Y[X]}`));
            else B.push(J, Buffer.from(`${Y}`))
        }
        return B
    }

    function gmQ(A) {
        return xX8[A] || "unknown"
    }
    async function bX8(A) {
        let Q = [];
        for await (let B of A) Q.push(B);
        return Buffer.concat(Q).toString("utf8")
    }

    function umQ(A, Q) {
        let B = hmQ(A),
            G = fmQ(this[EoA], B);
        if (G.timesInvoked++, G.data.callback) G.data = {
            ...G.data,
            ...G.data.callback(A)
        };
        let {
            data: {
                statusCode: Z,
                data: Y,
                headers: J,
                trailers: X,
                error: I
            },
            delay: W,
            persist: K
        } = G, {
            timesInvoked: V,
            times: H
        } = G;
        if (G.consumed = !K && V >= H, G.pending = V < H, I !== null) return qh1(this[EoA], B), Q.onError(I), !0;
        if (typeof W === "number" && W > 0) setTimeout(() => {
            D(this[EoA])
        }, W);
        else D(this[EoA]);

        function D(E, z = Y) {
            let $ = Array.isArray(A.headers) ? Lh1(A.headers) : A.headers,
                L = typeof z === "function" ? z({
                    ...A,
                    headers: $
                }) : z;
            if (yX8(L)) {
                L.then((j) => D(E, j));
                return
            }
            let N = bmQ(L),
                M = Nh1(J),
                R = Nh1(X);
            Q.onConnect?.((j) => Q.onError(j), null), Q.onHeaders?.(Z, M, F, gmQ(Z)), Q.onData?.(Buffer.from(N)), Q.onComplete?.(R), qh1(E, B)
        }

        function F() {}
        return !0
    }

    function fX8() {
        let A = this[_X8],
            Q = this[TX8],
            B = this[jX8];
        return function(Z, Y) {
            if (A.isMockActive) try {
                umQ.call(this, Z, Y)
            } catch (J) {
                if (J instanceof sAA) {
                    let X = A[PX8]();
                    if (X === !1) throw new sAA(`${J.message}: subsequent request to origin ${Q} was not allowed (net.connect disabled)`);
                    if (mmQ(X, Q)) B.call(this, Z, Y);
                    else throw new sAA(`${J.message}: subsequent request to origin ${Q} was not allowed (net.connect is not enabled for this origin)`)
                } else throw J
            } else B.call(this, Z, Y)
        }
    }

    function mmQ(A, Q) {
        let B = new URL(Q);
        if (A === !0) return !0;
        else if (Array.isArray(A) && A.some((G) => Qg(G, B.host))) return !0;
        return !1
    }

    function hX8(A) {
        if (A) {
            let {
                agent: Q,
                ...B
            } = A;
            return B
        }
    }
    dmQ.exports = {
        getResponseData: bmQ,
        getMockDispatch: fmQ,
        addMockDispatch: kX8,
        deleteMockDispatch: qh1,
        buildKey: hmQ,
        generateKeyValues: Nh1,
        matchValue: Qg,
        getResponse: bX8,
        getStatusText: gmQ,
        mockDispatch: umQ,
        buildMockDispatch: fX8,
        checkNetConnect: mmQ,
        buildMockOptions: hX8,
        getHeaderByName: vmQ,
        buildHeadersFromArray: Lh1
    }
});
