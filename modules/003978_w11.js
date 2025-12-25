async function w11(A, Q) {
    let {
        response: B,
        requestLogID: G,
        retryOfRequestLogID: Z,
        startTime: Y
    } = Q, J = await (async () => {
        if (Q.options.stream) {
            if (uH(A).debug("response", B.status, B.url, B.headers, B.body), Q.options.__streamClass) return Q.options.__streamClass.fromSSEResponse(B, Q.controller);
            return yC.fromSSEResponse(B, Q.controller)
        }
        if (B.status === 204) return null;
        if (Q.options.__binaryResponse) return B;
        let I = B.headers.get("content-type")?.split(";")[0]?.trim();
        if (I?.includes("application/json") || I?.endsWith("+json")) {
            let V = await B.json();
            return Ga1(V, B)
        }
        return await B.text()
    })();
    return uH(A).debug(`[${G}] response parsed`, ug({
        retryOfRequestLogID: Z,
        url: B.url,
        status: B.status,
        body: J,
        durationMs: Date.now() - Y
    })), J
}

