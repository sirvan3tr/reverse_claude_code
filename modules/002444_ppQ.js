var ppQ = U((I1G, dpQ) => {
    var {
        kState: QZA,
        kError: Ag1,
        kResult: bpQ,
        kAborted: twA,
        kLastProgressEventFired: Qg1
    } = eh1(), {
        ProgressEvent: LK8
    } = ypQ(), {
        getEncoding: fpQ
    } = kpQ(), {
        serializeAMimeType: OK8,
        parseMIMEType: hpQ
    } = vU(), {
        types: MK8
    } = LA("node:util"), {
        StringDecoder: gpQ
    } = LA("string_decoder"), {
        btoa: upQ
    } = LA("node:buffer"), RK8 = {
        enumerable: !0,
        writable: !1,
        configurable: !1
    };

    function _K8(A, Q, B, G) {
        if (A[QZA] === "loading") throw new DOMException("Invalid state", "InvalidStateError");
        A[QZA] = "loading", A[bpQ] = null, A[Ag1] = null;
        let Y = Q.stream().getReader(),
            J = [],
            X = Y.read(),
            I = !0;
        (async () => {
            while (!A[twA]) try {
                let {
                    done: W,
                    value: K
                } = await X;
                if (I && !A[twA]) queueMicrotask(() => {
                    ol("loadstart", A)
                });
                if (I = !1, !W && MK8.isUint8Array(K)) {
                    if (J.push(K), (A[Qg1] === void 0 || Date.now() - A[Qg1] >= 50) && !A[twA]) A[Qg1] = Date.now(), queueMicrotask(() => {
                        ol("progress", A)
                    });
                    X = Y.read()
                } else if (W) {
                    queueMicrotask(() => {
                        A[QZA] = "done";
                        try {
                            let V = jK8(J, B, Q.type, G);
                            if (A[twA]) return;
                            A[bpQ] = V, ol("load", A)
                        } catch (V) {
                            A[Ag1] = V, ol("error", A)
                        }
                        if (A[QZA] !== "loading") ol("loadend", A)
                    });
                    break
                }
            } catch (W) {
                if (A[twA]) return;
                queueMicrotask(() => {
                    if (A[QZA] = "done", A[Ag1] = W, ol("error", A), A[QZA] !== "loading") ol("loadend", A)
                });
                break
            }
        })()
    }

    function ol(A, Q) {
        let B = new LK8(A, {
            bubbles: !1,
            cancelable: !1
        });
        Q.dispatchEvent(B)
    }

    function jK8(A, Q, B, G) {
        switch (Q) {
            case "DataURL": {
                let Z = "data:",
                    Y = hpQ(B || "application/octet-stream");
                if (Y !== "failure") Z += OK8(Y);
                Z += ";base64,";
                let J = new gpQ("latin1");
                for (let X of A) Z += upQ(J.write(X));
                return Z += upQ(J.end()), Z
            }
            case "Text": {
                let Z = "failure";
                if (G) Z = fpQ(G);
                if (Z === "failure" && B) {
                    let Y = hpQ(B);
                    if (Y !== "failure") Z = fpQ(Y.parameters.get("charset"))
                }
                if (Z === "failure") Z = "UTF-8";
                return TK8(A, Z)
            }
            case "ArrayBuffer":
                return mpQ(A).buffer;
            case "BinaryString": {
                let Z = "",
                    Y = new gpQ("latin1");
                for (let J of A) Z += Y.write(J);
                return Z += Y.end(), Z
            }
        }
    }

    function TK8(A, Q) {
        let B = mpQ(A),
            G = PK8(B),
            Z = 0;
        if (G !== null) Q = G, Z = G === "UTF-8" ? 3 : 2;
        let Y = B.slice(Z);
        return new TextDecoder(Q).decode(Y)
    }

    function PK8(A) {
        let [Q, B, G] = A;
        if (Q === 239 && B === 187 && G === 191) return "UTF-8";
        else if (Q === 254 && B === 255) return "UTF-16BE";
        else if (Q === 255 && B === 254) return "UTF-16LE";
        return null
    }

    function mpQ(A) {
        let Q = A.reduce((G, Z) => {
                return G + Z.byteLength
            }, 0),
            B = 0;
        return A.reduce((G, Z) => {
            return G.set(Z, B), B += Z.byteLength, G
        }, new Uint8Array(Q))
    }
    dpQ.exports = {
        staticPropertyDescriptors: RK8,
        readOperation: _K8,
        fireAProgressEvent: ol
    }
});
