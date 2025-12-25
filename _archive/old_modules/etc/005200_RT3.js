async function RT3(A, Q) {
    let {
        certificate: B,
        certificatePath: G
    } = A, Z = B || await MT3(G, "utf8"), Y = Q ? Z : void 0, J = /(-+BEGIN CERTIFICATE-+)(\n\r?|\r\n?)([A-Za-z0-9+/\n\r]+=*)(\n\r?|\r\n?)(-+END CERTIFICATE-+)/g, X = [], I;
    do
        if (I = J.exec(Z), I) X.push(I[3]); while (I);
    if (X.length === 0) throw Error("The file at the specified path does not contain a PEM-encoded certificate.");
    let W = UmB("sha1").update(Buffer.from(X[0], "base64")).digest("hex").toUpperCase(),
        K = UmB("sha256").update(Buffer.from(X[0], "base64")).digest("hex").toUpperCase();
    return {
        certificateContents: Z,
        thumbprintSha256: K,
        thumbprint: W,
        x5c: Y
    }
}
