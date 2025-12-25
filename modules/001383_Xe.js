async function Xe(A, Q, B) {
    if (Q = Q || "", B = B || globalThis.crypto && globalThis.crypto.subtle || xe0.SubtleCrypto, !B) throw Error("No SubtleCrypto implementation found");
    try {
        let G = await B.importKey("raw", PU1(Q), {
                name: "AES-CBC",
                length: 128
            }, !0, ["encrypt", "decrypt"]),
            [Z, Y] = A.split("."),
            J = await B.decrypt({
                name: "AES-CBC",
                iv: PU1(Z)
            }, G, PU1(Y));
        return new TextDecoder().decode(J)
    } catch (G) {
        throw Error("Failed to decrypt")
    }
}

