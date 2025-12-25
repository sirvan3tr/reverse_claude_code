var CR1 = U((Dh4) => {
    var Vh4 = gVQ(),
        uVQ = (A, Q) => (B, G) => async (Z) => {
            let {
                response: Y
            } = await B(Z);
            try {
                let J = await Q(Y, A);
                return {
                    response: Y,
                    output: J
                }
            } catch (J) {
                if (Object.defineProperty(J, "$response", {
                        value: Y,
                        enumerable: !1,
                        writable: !1,
                        configurable: !1
                    }), !("$metadata" in J)) {
                    try {
                        J.message += `
  Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.`
                    } catch (I) {
                        if (!G.logger || G.logger?.constructor?.name === "NoOpLogger") console.warn("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.");
                        else G.logger?.warn?.("Deserialization error: to see the raw response, inspect the hidden field {error}.$response on this object.")
                    }
                    if (typeof J.$responseBodyText < "u") {
                        if (J.$response) J.$response.body = J.$responseBodyText
                    }
                    try {
                        if (Vh4.HttpResponse.isInstance(Y)) {
                            let {
                                headers: I = {}
                            } = Y, W = Object.entries(I);
                            J.$metadata = {
                                httpStatusCode: Y.statusCode,
                                requestId: zR1(/^x-[\w-]+-request-?id$/, W),
                                extendedRequestId: zR1(/^x-[\w-]+-id-2$/, W),
                                cfId: zR1(/^x-[\w-]+-cf-id$/, W)
                            }
                        }
                    } catch (I) {}
                }
                throw J
            }
        }, zR1 = (A, Q) => {
            return (Q.find(([B]) => {
                return B.match(A)
            }) || [void 0, void 0])[1]
        }, mVQ = (A, Q) => (B, G) => async (Z) => {
            let Y = A,
                J = G.endpointV2?.url && Y.urlParser ? async () => Y.urlParser(G.endpointV2.url): Y.endpoint;
            if (!J) throw Error("No valid endpoint provider available.");
            let X = await Q(Z.input, {
                ...A,
                endpoint: J
            });
            return B({
                ...Z,
                request: X
            })
        }, dVQ = {
            name: "deserializerMiddleware",
            step: "deserialize",
            tags: ["DESERIALIZER"],
            override: !0
        }, pVQ = {
            name: "serializerMiddleware",
            step: "serialize",
            tags: ["SERIALIZER"],
            override: !0
        };

    function Hh4(A, Q, B) {
        return {
            applyToStack: (G) => {
                G.add(uVQ(A, B), dVQ), G.add(mVQ(A, Q), pVQ)
            }
        }
    }
    Dh4.deserializerMiddleware = uVQ;
    Dh4.deserializerMiddlewareOption = dVQ;
    Dh4.getSerdePlugin = Hh4;
    Dh4.serializerMiddleware = mVQ;
    Dh4.serializerMiddlewareOption = pVQ
});
