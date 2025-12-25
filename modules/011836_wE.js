function wE(A) {
    try {
        let B = jA(),
            {
                resolvedPath: G
            } = eX(B, A),
            {
                buffer: Z,
                bytesRead: Y
            } = B.readSync(G, {
                length: 4096
            });
        if (Y === 0) return "utf8";
        if (Y >= 2) {
            if (Z[0] === 255 && Z[1] === 254) return "utf16le"
        }
        if (Y >= 3 && Z[0] === 239 && Z[1] === 187 && Z[2] === 191) return "utf8";
        return "utf8"
    } catch (B) {
        return t(B), "utf8"
    }
}

