async function Og2(A, Q, B) {
    try {
        return await SQ.get(A, {
            signal: Q,
            maxRedirects: 0,
            responseType: "arraybuffer",
            maxContentLength: Ei5,
            headers: {
                Accept: "text/markdown, text/html, */*"
            }
        })
    } catch (G) {
        if (SQ.isAxiosError(G) && G.response && [301, 302, 307, 308].includes(G.response.status)) {
            let Z = G.response.headers.location;
            if (!Z) throw Error("Redirect missing Location header");
            let Y = new URL(Z, A).toString();
            if (B(A, Y)) return Og2(Y, Q, B);
            else return {
                type: "redirect",
                originalUrl: A,
                redirectUrl: Y,
                statusCode: G.response.status
            }
        }
        throw G
    }
}

