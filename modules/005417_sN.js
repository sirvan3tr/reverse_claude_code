function sN(A, Q, B) {
    let G = {
        ...A,
        path: A.path ?? []
    };
    if (!A.message) {
        let Z = U_A(A.inst?._zod.def?.error?.(A)) ?? U_A(Q?.error?.(A)) ?? U_A(B.customError?.(A)) ?? U_A(B.localeError?.(A)) ?? "Invalid input";
        G.message = Z
    }
    if (delete G.inst, delete G.continue, !Q?.reportInput) delete G.input;
    return G
}

