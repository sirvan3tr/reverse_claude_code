var jHQ = U((RHQ) => {
    Object.defineProperty(RHQ, "__esModule", {
        value: !0
    });
    RHQ.createBufferedReadable = void 0;
    RHQ.createBufferedReadableStream = LHQ;
    RHQ.merge = OHQ;
    RHQ.flush = tcA;
    RHQ.sizeOf = E7A;
    RHQ.modeOf = MHQ;
    var Lg4 = qR1();

    function LHQ(A, Q, B) {
        let G = A.getReader(),
            Z = !1,
            Y = 0,
            J = ["", new Lg4.ByteArrayCollector((W) => new Uint8Array(W))],
            X = -1,
            I = async (W) => {
                let {
                    value: K,
                    done: V
                } = await G.read(), H = K;
                if (V) {
                    if (X !== -1) {
                        let D = tcA(J, X);
                        if (E7A(D) > 0) W.enqueue(D)
                    }
                    W.close()
                } else {
                    let D = MHQ(H, !1);
                    if (X !== D) {
                        if (X >= 0) W.enqueue(tcA(J, X));
                        X = D
                    }
                    if (X === -1) {
                        W.enqueue(H);
                        return
                    }
                    let F = E7A(H);
                    Y += F;
                    let E = E7A(J[X]);
                    if (F >= Q && E === 0) W.enqueue(H);
                    else {
                        let z = OHQ(J, X, H);
                        if (!Z && Y > Q * 2) Z = !0, B?.warn(`@smithy/util-stream - stream chunk size ${F} is below threshold of ${Q}, automatically buffering.`);
                        if (z >= Q) W.enqueue(tcA(J, X));
                        else await I(W)
                    }
                }
            };
        return new ReadableStream({
            pull: I
        })
    }
    RHQ.createBufferedReadable = LHQ;

    function OHQ(A, Q, B) {
        switch (Q) {
            case 0:
                return A[0] += B, E7A(A[0]);
            case 1:
            case 2:
                return A[Q].push(B), E7A(A[Q])
        }
    }

    function tcA(A, Q) {
        switch (Q) {
            case 0:
                let B = A[0];
                return A[0] = "", B;
            case 1:
            case 2:
                return A[Q].flush()
        }
        throw Error(`@smithy/util-stream - invalid index ${Q} given to flush()`)
    }

    function E7A(A) {
        return A?.byteLength ?? A?.length ?? 0
    }

    function MHQ(A, Q = !0) {
        if (Q && typeof Buffer < "u" && A instanceof Buffer) return 2;
        if (A instanceof Uint8Array) return 1;
        if (typeof A === "string") return 0;
        return -1
    }
});
