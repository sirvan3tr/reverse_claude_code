function x2A(A, Q = "utf8") {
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
            }),
            J = Z.toString(Q, 0, Y);
        return LX7(J)
    } catch (B) {
        return t(B), "LF"
    }
}

