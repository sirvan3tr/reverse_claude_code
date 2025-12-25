async function jU3(A, Q, B, G, Z) {
    var Y;
    if (!((Y = B.request.streamResponseStatusCodes) === null || Y === void 0 ? void 0 : Y.has(B.status)) && B.bodyAsText) {
        let J = B.bodyAsText,
            X = B.headers.get("Content-Type") || "",
            I = !X ? [] : X.split(";").map((W) => W.toLowerCase());
        try {
            if (I.length === 0 || I.some((W) => A.indexOf(W) !== -1)) return B.parsedBody = JSON.parse(J), B;
            else if (I.some((W) => Q.indexOf(W) !== -1)) {
                if (!Z) throw Error("Parsing XML not supported.");
                let W = await Z(J, G.xml);
                return B.parsedBody = W, B
            }
        } catch (W) {
            let K = `Error "${W}" occurred while parsing the response body - ${B.bodyAsText}.`,
                V = W.code || UXA.PARSE_ERROR;
            throw new UXA(K, {
                code: V,
                statusCode: B.status,
                request: B.request,
                response: B
            })
        }
    }
    return B
}
