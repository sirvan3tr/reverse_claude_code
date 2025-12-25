function uo2(A) {
    if (A.type !== "image") return null;
    let Q = go2(A.id, A.mediaType || "image/png");
    return TU0.set(A.id, Q), Q
}

