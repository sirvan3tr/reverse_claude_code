function _U3(A, Q, B, G) {
    var Z, Y, J, X, I;
    let W = 200 <= A.status && A.status < 300;
    if (RU3(Q) ? W : !!B)
        if (B) {
            if (!B.isError) return {
                error: null,
                shouldReturnResponse: !1
            }
        } else return {
            error: null,
            shouldReturnResponse: !1
        };
    let V = B !== null && B !== void 0 ? B : Q.responses.default,
        H = ((Z = A.request.streamResponseStatusCodes) === null || Z === void 0 ? void 0 : Z.has(A.status)) ? `Unexpected status code: ${A.status}` : A.bodyAsText,
        D = new UXA(H, {
            statusCode: A.status,
            request: A.request,
            response: A
        });
    if (!V && !(((J = (Y = A.parsedBody) === null || Y === void 0 ? void 0 : Y.error) === null || J === void 0 ? void 0 : J.code) && ((I = (X = A.parsedBody) === null || X === void 0 ? void 0 : X.error) === null || I === void 0 ? void 0 : I.message))) throw D;
    let F = V === null || V === void 0 ? void 0 : V.bodyMapper,
        E = V === null || V === void 0 ? void 0 : V.headersMapper;
    try {
        if (A.parsedBody) {
            let z = A.parsedBody,
                $;
            if (F) {
                let N = z;
                if (Q.isXML && F.type.name === Xu.Sequence) {
                    N = [];
                    let M = F.xmlElementName;
                    if (typeof z === "object" && M) N = z[M]
                }
                $ = Q.serializer.deserialize(F, N, "error.response.parsedBody", G)
            }
            let L = z.error || $ || z;
            if (D.code = L.code, L.message) D.message = L.message;
            if (F) D.response.parsedBody = $
        }
        if (A.headers && E) D.response.parsedHeaders = Q.serializer.deserialize(E, A.headers.toJSON(), "operationRes.parsedHeaders")
    } catch (z) {
        D.message = `Error "${z.message}" occurred in deserializing the responseBody - "${A.bodyAsText}" for the default response.`
    }
    return {
        error: D,
        shouldReturnResponse: !1
    }
}
