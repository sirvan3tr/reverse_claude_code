var ABQ = O(() => {
    Hj();
    vZ();
    cq();
    oQQ();
    kx();
    _mA();
    cw1();
    OmA();
    SmA = typeof fetch === "function" && typeof Request === "function" && typeof Response === "function", sQQ = SmA && typeof ReadableStream === "function", FB4 = SmA && (typeof TextEncoder === "function" ? ((A) => (Q) => A.encode(Q))(new TextEncoder) : async (A) => new Uint8Array(await new Response(A).arrayBuffer())), EB4 = sQQ && tQQ(() => {
        let A = !1,
            Q = new Request(x7.origin, {
                body: new ReadableStream,
                method: "POST",
                get duplex() {
                    return A = !0, "half"
                }
            }).headers.has("Content-Type");
        return A && !Q
    }), iw1 = sQQ && tQQ(() => o1.isReadableStream(new Response("").body)), PmA = {
        stream: iw1 && ((A) => A.body)
    };
    SmA && ((A) => {
        ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((Q) => {
            !PmA[Q] && (PmA[Q] = o1.isFunction(A[Q]) ? (B) => B[Q]() : (B, G) => {
                throw new Y2(`Response type '${Q}' is not supported`, Y2.ERR_NOT_SUPPORT, G)
            })
        })
    })(new Response);
    eQQ = SmA && (async (A) => {
        let {
            url: Q,
            method: B,
            data: G,
            signal: Z,
            cancelToken: Y,
            timeout: J,
            onDownloadProgress: X,
            onUploadProgress: I,
            responseType: W,
            headers: K,
            withCredentials: V = "same-origin",
            fetchOptions: H
        } = TmA(A);
        W = W ? (W + "").toLowerCase() : "text";
        let D = aQQ([Z, Y && Y.toAbortSignal()], J),
            F, E = D && D.unsubscribe && (() => {
                D.unsubscribe()
            }),
            z;
        try {
            if (I && EB4 && B !== "get" && B !== "head" && (z = await CB4(K, G)) !== 0) {
                let R = new Request(Q, {
                        method: "POST",
                        body: G,
                        duplex: "half"
                    }),
                    j;
                if (o1.isFormData(G) && (j = R.headers.get("content-type"))) K.setContentType(j);
                if (R.body) {
                    let [P, b] = o3A(z, ef(r3A(I)));
                    G = lw1(R.body, rQQ, P, b)
                }
            }
            if (!o1.isString(V)) V = V ? "include" : "omit";
            let $ = "credentials" in Request.prototype;
            F = new Request(Q, {
                ...H,
                signal: D,
                method: B.toUpperCase(),
                headers: K.normalize().toJSON(),
                body: G,
                duplex: "half",
                credentials: $ ? V : void 0
            });
            let L = await fetch(F),
                N = iw1 && (W === "stream" || W === "response");
            if (iw1 && (X || N && E)) {
                let R = {};
                ["status", "statusText", "headers"].forEach((S) => {
                    R[S] = L[S]
                });
                let j = o1.toFiniteNumber(L.headers.get("content-length")),
                    [P, b] = X && o3A(j, ef(r3A(X), !0)) || [];
                L = new Response(lw1(L.body, rQQ, P, () => {
                    b && b(), E && E()
                }), R)
            }
            W = W || "text";
            let M = await PmA[o1.findKey(PmA, W) || "text"](L, A);
            return !N && E && E(), await new Promise((R, j) => {
                bx(R, j, {
                    data: M,
                    headers: HX.from(L.headers),
                    status: L.status,
                    statusText: L.statusText,
                    config: A,
                    request: F
                })
            })
        } catch ($) {
            if (E && E(), $ && $.name === "TypeError" && /fetch/i.test($.message)) throw Object.assign(new Y2("Network Error", Y2.ERR_NETWORK, A, F), {
                cause: $.cause || $
            });
            throw Y2.from($, $ && $.code, A, F)
        }
    })
});
