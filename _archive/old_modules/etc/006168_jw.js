function jw(A) {
    if (!A) return;
    let Q = A.find((B) => B.type === "connected" && B.name === "ide");
    return Q?.type === "connected" ? Q : void 0
}
