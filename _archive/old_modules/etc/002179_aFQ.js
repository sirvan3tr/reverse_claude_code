var aFQ = U((Lc4) => {
    var iFQ = kG();
    class nFQ {
        marshaller;
        serializer;
        deserializer;
        serdeContext;
        defaultContentType;
        constructor({
            marshaller: A,
            serializer: Q,
            deserializer: B,
            serdeContext: G,
            defaultContentType: Z
        }) {
            this.marshaller = A, this.serializer = Q, this.deserializer = B, this.serdeContext = G, this.defaultContentType = Z
        }
        async serializeEventStream({
            eventStream: A,
            requestSchema: Q,
            initialRequest: B
        }) {
            let G = this.marshaller,
                Z = Q.getEventStreamMember(),
                Y = Q.getMemberSchema(Z),
                J = this.serializer,
                X = this.defaultContentType,
                I = Symbol("initialRequestMarker"),
                W = {
                    async * [Symbol.asyncIterator]() {
                        if (B) {
                            let K = {
                                ":event-type": {
                                    type: "string",
                                    value: "initial-request"
                                },
                                ":message-type": {
                                    type: "string",
                                    value: "event"
                                },
                                ":content-type": {
                                    type: "string",
                                    value: X
                                }
                            };
                            J.write(Q, B);
                            let V = J.flush();
                            yield {
                                [I]: !0, headers: K, body: V
                            }
                        }
                        for await (let K of A) yield K
                    }
                };
            return G.serialize(W, (K) => {
                if (K[I]) return {
                    headers: K.headers,
                    body: K.body
                };
                let V = Object.keys(K).find(($) => {
                        return $ !== "__type"
                    }) ?? "",
                    {
                        additionalHeaders: H,
                        body: D,
                        eventType: F,
                        explicitPayloadContentType: E
                    } = this.writeEventBody(V, Y, K);
                return {
                    headers: {
                        ":event-type": {
                            type: "string",
                            value: F
                        },
                        ":message-type": {
                            type: "string",
                            value: "event"
                        },
                        ":content-type": {
                            type: "string",
                            value: E ?? X
                        },
                        ...H
                    },
                    body: D
                }
            })
        }
        async deserializeEventStream({
            response: A,
            responseSchema: Q,
            initialResponseContainer: B
        }) {
            let G = this.marshaller,
                Z = Q.getEventStreamMember(),
                J = Q.getMemberSchema(Z).getMemberSchemas(),
                X = Symbol("initialResponseMarker"),
                I = G.deserialize(A.body, async (V) => {
                    let H = Object.keys(V).find((F) => {
                            return F !== "__type"
                        }) ?? "",
                        D = V[H].body;
                    if (H === "initial-response") {
                        let F = await this.deserializer.read(Q, D);
                        return delete F[Z], {
                            [X]: !0,
                            ...F
                        }
                    } else if (H in J) {
                        let F = J[H];
                        if (F.isStructSchema()) {
                            let E = {},
                                z = !1;
                            for (let [$, L] of F.structIterator()) {
                                let {
                                    eventHeader: N,
                                    eventPayload: M
                                } = L.getMergedTraits();
                                if (z = z || Boolean(N || M), M) {
                                    if (L.isBlobSchema()) E[$] = D;
                                    else if (L.isStringSchema()) E[$] = (this.serdeContext?.utf8Encoder ?? iFQ.toUtf8)(D);
                                    else if (L.isStructSchema()) E[$] = await this.deserializer.read(L, D)
                                } else if (N) {
                                    let R = V[H].headers[$]?.value;
                                    if (R != null)
                                        if (L.isNumericSchema())
                                            if (R && typeof R === "object" && "bytes" in R) E[$] = BigInt(R.toString());
                                            else E[$] = Number(R);
                                    else E[$] = R
                                }
                            }
                            if (z) return {
                                [H]: E
                            }
                        }
                        return {
                            [H]: await this.deserializer.read(F, D)
                        }
                    } else return {
                        $unknown: V
                    }
                }),
                W = I[Symbol.asyncIterator](),
                K = await W.next();
            if (K.done) return I;
            if (K.value?.[X]) {
                if (!Q) throw Error("@smithy::core/protocols - initial-response event encountered in event stream but no response schema given.");
                for (let [V, H] of Object.entries(K.value)) B[V] = H
            }
            return {
                async * [Symbol.asyncIterator]() {
                    if (!K?.value?.[X]) yield K.value;
                    while (!0) {
                        let {
                            done: V,
                            value: H
                        } = await W.next();
                        if (V) break;
                        yield H
                    }
                }
            }
        }
        writeEventBody(A, Q, B) {
            let G = this.serializer,
                Z = A,
                Y = null,
                J, X = (() => {
                    return Q.getSchema()[4].includes(A)
                })(),
                I = {};
            if (!X) {
                let [V, H] = B[A];
                Z = V, G.write(15, H)
            } else {
                let V = Q.getMemberSchema(A);
                if (V.isStructSchema()) {
                    for (let [H, D] of V.structIterator()) {
                        let {
                            eventHeader: F,
                            eventPayload: E
                        } = D.getMergedTraits();
                        if (E) {
                            Y = H;
                            break
                        } else if (F) {
                            let z = B[A][H],
                                $ = "binary";
                            if (D.isNumericSchema())
                                if (-2147483648 <= z && z <= 2147483647) $ = "integer";
                                else $ = "long";
                            else if (D.isTimestampSchema()) $ = "timestamp";
                            else if (D.isStringSchema()) $ = "string";
                            else if (D.isBooleanSchema()) $ = "boolean";
                            if (z != null) I[H] = {
                                type: $,
                                value: z
                            }, delete B[A][H]
                        }
                    }
                    if (Y !== null) {
                        let H = V.getMemberSchema(Y);
                        if (H.isBlobSchema()) J = "application/octet-stream";
                        else if (H.isStringSchema()) J = "text/plain";
                        G.write(H, B[A][Y])
                    } else G.write(V, B[A])
                } else throw Error("@smithy/core/event-streams - non-struct member not supported in event stream union.")
            }
            let W = G.flush();
            return {
                body: typeof W === "string" ? (this.serdeContext?.utf8Decoder ?? iFQ.fromUtf8)(W) : W,
                eventType: Z,
                explicitPayloadContentType: J,
                additionalHeaders: I
            }
        }
    }
    Lc4.EventStreamSerde = nFQ
});
