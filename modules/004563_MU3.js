async function MU3(A, Q, B, G, Z) {
    let Y = await jU3(A, Q, B, G, Z);
    if (!OU3(Y)) return Y;
    let J = Ku(Y.request),
        X = J === null || J === void 0 ? void 0 : J.operationSpec;
    if (!X || !X.responses) return Y;
    let I = LU3(Y),
        {
            error: W,
            shouldReturnResponse: K
        } = _U3(Y, X, I, G);
    if (W) throw W;
    else if (K) return Y;
    if (I) {
        if (I.bodyMapper) {
            let V = Y.parsedBody;
            if (X.isXML && I.bodyMapper.type.name === Xu.Sequence) V = typeof V === "object" ? V[I.bodyMapper.xmlElementName] : [];
            try {
                Y.parsedBody = X.serializer.deserialize(I.bodyMapper, V, "operationRes.parsedBody", G)
            } catch (H) {
                throw new UXA(`Error ${H} occurred in deserializing the responseBody - ${Y.bodyAsText}`, {
                    statusCode: Y.status,
                    request: Y.request,
                    response: Y
                })
            }
        } else if (X.httpMethod === "HEAD") Y.parsedBody = B.status >= 200 && B.status < 300;
        if (I.headersMapper) Y.parsedHeaders = X.serializer.deserialize(I.headersMapper, Y.headers.toJSON(), "operationRes.parsedHeaders", {
            xml: {},
            ignoreUnknownProperties: !0
        })
    }
    return Y
}

