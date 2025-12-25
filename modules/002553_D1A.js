function D1A(A) {
    let {
        permissionMode: Q,
        mainLoopModel: B,
        exceeds200kTokens: G = !1
    } = A;
    if (V1A() === "opusplan" && Q === "plan" && !G) return H1A();
    if (V1A() === "haiku" && Q === "plan") return CM();
    return B
}

