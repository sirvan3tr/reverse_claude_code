async function ia5(A, Q, B, G = {}) {
    let Z = await SQ.get(A, {
            timeout: 300000,
            responseType: "arraybuffer",
            ...G
        }),
        Y = ga5("sha256");
    Y.update(Z.data);
    let J = Y.digest("hex");
    if (J !== Q) throw Error(`Checksum mismatch: expected ${Q}, got ${J}`);
    (await import("fs")).writeFileSync(B, Buffer.from(Z.data)), ma5(B, 493)
}
