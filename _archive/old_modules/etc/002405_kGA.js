var kGA = U((zAG, AgQ) => {
    var wwA = N3(),
        {
            ReadableStreamFrom: LG8,
            isBlobLike: nhQ,
            isReadableStreamLike: OG8,
            readableStreamClose: MG8,
            createDeferredPromise: RG8,
            fullyReadBody: _G8,
            extractMimeType: jG8,
            utf8DecodeBytes: rhQ
        } = KN(),
        {
            FormData: ahQ
        } = UwA(),
        {
            kState: vGA
        } = fl(),
        {
            webidl: TG8
        } = BF(),
        {
            Blob: PG8
        } = LA("node:buffer"),
        Mf1 = LA("node:assert"),
        {
            isErrored: shQ,
            isDisturbed: SG8
        } = LA("node:stream"),
        {
            isArrayBuffer: xG8
        } = LA("node:util/types"),
        {
            serializeAMimeType: yG8
        } = vU(),
        {
            multipartFormDataParser: vG8
        } = ihQ(),
        Rf1;
    try {
        let A = LA("node:crypto");
        Rf1 = (Q) => A.randomInt(0, Q)
    } catch {
        Rf1 = (A) => Math.floor(Math.random(A))
    }
    var iaA = new TextEncoder;

    function kG8() {}
    var _f1 = globalThis.FinalizationRegistry && process.version.indexOf("v18") !== 0,
        jf1;
    if (_f1) jf1 = new FinalizationRegistry((A) => {
        let Q = A.deref();
        if (Q && !Q.locked && !SG8(Q) && !shQ(Q)) Q.cancel("Response object has been garbage collected").catch(kG8)
    });

    function thQ(A, Q = !1) {
        let B = null;
        if (A instanceof ReadableStream) B = A;
        else if (nhQ(A)) B = A.stream();
        else B = new ReadableStream({
            async pull(I) {
                let W = typeof Z === "string" ? iaA.encode(Z) : Z;
                if (W.byteLength) I.enqueue(W);
                queueMicrotask(() => MG8(I))
            },
            start() {},
            type: "bytes"
        });
        Mf1(OG8(B));
        let G = null,
            Z = null,
            Y = null,
            J = null;
        if (typeof A === "string") Z = A, J = "text/plain;charset=UTF-8";
        else if (A instanceof URLSearchParams) Z = A.toString(), J = "application/x-www-form-urlencoded;charset=UTF-8";
        else if (xG8(A)) Z = new Uint8Array(A.slice());
        else if (ArrayBuffer.isView(A)) Z = new Uint8Array(A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength));
        else if (wwA.isFormDataLike(A)) {
            let I = `----formdata-undici-0${`${Rf1(100000000000)}`.padStart(11,"0")}`,
                W = `--${I}\r
Content-Disposition: form-data`; /*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */
            let K = (z) => z.replace(/\n/g, "%0A").replace(/\r/g, "%0D").replace(/"/g, "%22"),
                V = (z) => z.replace(/\r?\n|\r/g, `\r
`),
                H = [],
                D = new Uint8Array([13, 10]);
            Y = 0;
            let F = !1;
            for (let [z, $] of A)
                if (typeof $ === "string") {
                    let L = iaA.encode(W + `; name="${K(V(z))}"\r
\r
${V($)}\r
`);
                    H.push(L), Y += L.byteLength
                } else {
                    let L = iaA.encode(`${W}; name="${K(V(z))}"` + ($.name ? `; filename="${K($.name)}"` : "") + `\r
Content-Type: ${$.type||"application/octet-stream"}\r
\r
`);
                    if (H.push(L, $, D), typeof $.size === "number") Y += L.byteLength + $.size + D.byteLength;
                    else F = !0
                } let E = iaA.encode(`--${I}--`);
            if (H.push(E), Y += E.byteLength, F) Y = null;
            Z = A, G = async function*() {
                for (let z of H)
                    if (z.stream) yield* z.stream();
                    else yield z
            }, J = `multipart/form-data; boundary=${I}`
        } else if (nhQ(A)) {
            if (Z = A, Y = A.size, A.type) J = A.type
        } else if (typeof A[Symbol.asyncIterator] === "function") {
            if (Q) throw TypeError("keepalive");
            if (wwA.isDisturbed(A) || A.locked) throw TypeError("Response body object should not be disturbed or locked");
            B = A instanceof ReadableStream ? A : LG8(A)
        }
        if (typeof Z === "string" || wwA.isBuffer(Z)) Y = Buffer.byteLength(Z);
        if (G != null) {
            let I;
            B = new ReadableStream({
                async start() {
                    I = G(A)[Symbol.asyncIterator]()
                },
                async pull(W) {
                    let {
                        value: K,
                        done: V
                    } = await I.next();
                    if (V) queueMicrotask(() => {
                        W.close(), W.byobRequest?.respond(0)
                    });
                    else if (!shQ(B)) {
                        let H = new Uint8Array(K);
                        if (H.byteLength) W.enqueue(H)
                    }
                    return W.desiredSize > 0
                },
                async cancel(W) {
                    await I.return()
                },
                type: "bytes"
            })
        }
        return [{
            stream: B,
            source: Z,
            length: Y
        }, J]
    }

    function bG8(A, Q = !1) {
        if (A instanceof ReadableStream) Mf1(!wwA.isDisturbed(A), "The body has already been consumed."), Mf1(!A.locked, "The stream is locked.");
        return thQ(A, Q)
    }

    function fG8(A, Q) {
        let [B, G] = Q.stream.tee();
        if (_f1) jf1.register(A, new WeakRef(B));
        return Q.stream = B, {
            stream: G,
            length: Q.length,
            source: Q.source
        }
    }

    function hG8(A) {
        if (A.aborted) throw new DOMException("The operation was aborted.", "AbortError")
    }

    function gG8(A) {
        return {
            blob() {
                return yGA(this, (B) => {
                    let G = ohQ(this);
                    if (G === null) G = "";
                    else if (G) G = yG8(G);
                    return new PG8([B], {
                        type: G
                    })
                }, A)
            },
            arrayBuffer() {
                return yGA(this, (B) => {
                    return new Uint8Array(B).buffer
                }, A)
            },
            text() {
                return yGA(this, rhQ, A)
            },
            json() {
                return yGA(this, mG8, A)
            },
            formData() {
                return yGA(this, (B) => {
                    let G = ohQ(this);
                    if (G !== null) switch (G.essence) {
                        case "multipart/form-data": {
                            let Z = vG8(B, G);
                            if (Z === "failure") throw TypeError("Failed to parse body as FormData.");
                            let Y = new ahQ;
                            return Y[vGA] = Z, Y
                        }
                        case "application/x-www-form-urlencoded": {
                            let Z = new URLSearchParams(B.toString()),
                                Y = new ahQ;
                            for (let [J, X] of Z) Y.append(J, X);
                            return Y
                        }
                    }
                    throw TypeError('Content-Type was not one of "multipart/form-data" or "application/x-www-form-urlencoded".')
                }, A)
            },
            bytes() {
                return yGA(this, (B) => {
                    return new Uint8Array(B)
                }, A)
            }
        }
    }

    function uG8(A) {
        Object.assign(A.prototype, gG8(A))
    }
    async function yGA(A, Q, B) {
        if (TG8.brandCheck(A, B), ehQ(A)) throw TypeError("Body is unusable: Body has already been read");
        hG8(A[vGA]);
        let G = RG8(),
            Z = (J) => G.reject(J),
            Y = (J) => {
                try {
                    G.resolve(Q(J))
                } catch (X) {
                    Z(X)
                }
            };
        if (A[vGA].body == null) return Y(Buffer.allocUnsafe(0)), G.promise;
        return await _G8(A[vGA].body, Y, Z), G.promise
    }

    function ehQ(A) {
        let Q = A[vGA].body;
        return Q != null && (Q.stream.locked || wwA.isDisturbed(Q.stream))
    }

    function mG8(A) {
        return JSON.parse(rhQ(A))
    }

    function ohQ(A) {
        let Q = A[vGA].headersList,
            B = jG8(Q);
        if (B === "failure") return null;
        return B
    }
    AgQ.exports = {
        extractBody: thQ,
        safelyExtractBody: bG8,
        cloneBody: fG8,
        mixinBody: uG8,
        streamRegistry: jf1,
        hasFinalizationRegistry: _f1,
        bodyUnusable: ehQ
    }
});
