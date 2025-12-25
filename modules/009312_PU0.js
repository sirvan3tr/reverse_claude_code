function PU0(A) {
    if (A.type !== "image") return null;
    try {
        TA7();
        let Q = jA(),
            B = go2(A.id, A.mediaType || "image/png");
        return Q.writeFileSync(B, A.content, {
            encoding: "base64",
            flush: !0,
            mode: 384
        }), TU0.set(A.id, B), k(`Stored image ${A.id} to ${B}`), B
    } catch (Q) {
        return k(`Failed to store image: ${Q}`), null
    }
}

