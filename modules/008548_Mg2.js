async function Mg2(A, Q) {
    if (!zi5(A)) throw Error("Invalid URL");
    let B = qg2.get(A);
    if (B) return {
        bytes: B.bytes,
        code: B.code,
        codeText: B.codeText,
        content: B.content,
        contentType: B.contentType
    };
    let G, Z = A;
    try {
        if (G = new URL(A), G.protocol === "http:") G.protocol = "https:", Z = G.toString();
        let K = G.hostname;
        if (!zQ().skipWebFetchPreflight) switch ((await Ci5(K)).status) {
            case "allowed":
                break;
            case "blocked":
                throw new AC0(K);
            case "check_failed":
                throw new QC0(K)
        }
    } catch (K) {
        if (t(K), K instanceof AC0 || K instanceof QC0) throw K
    }
    let Y = await Og2(Z, Q.signal, $i5);
    if (Ui5(Y)) return Y;
    let J = Buffer.from(Y.data).toString("utf-8"),
        X = Y.headers["content-type"] ?? "",
        I = Buffer.byteLength(J),
        W;
    if (X.includes("text/html")) W = new Ng2.default().turndown(J);
    else W = J;
    if (W.length > _I1 && !A31()) W = W.substring(0, _I1) + "...[content truncated]";
    return qg2.set(A, {
        bytes: I,
        code: Y.status,
        codeText: Y.statusText,
        content: W,
        contentType: X
    }), {
        code: Y.status,
        codeText: Y.statusText,
        content: W,
        contentType: X,
        bytes: I
    }
}
