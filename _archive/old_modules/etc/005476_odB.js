function odB(A, Q, B, G) {
    if (!A) {
        let Z = {
            code: "custom",
            input: B,
            inst: G,
            path: [...G._zod.def.path ?? []],
            continue: !G._zod.def.abort
        };
        if (G._zod.def.params) Z.params = G._zod.def.params;
        Q.issues.push(wQ0(Z))
    }
}
