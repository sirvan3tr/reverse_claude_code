function Sr(A, Q, B = !1) {
    let {
        tools: G,
        disallowedTools: Z,
        source: Y
    } = A, J = aF0({
        tools: Q,
        isBuiltIn: Y === "built-in",
        isAsync: B
    }), X = new Set(Z?.map((E) => {
        let {
            toolName: z
        } = gM(E);
        return z
    }) ?? []), I = J.filter((E) => !X.has(E.name));
    if (G === void 0 || G.length === 1 && G[0] === "*") return {
        hasWildcard: !0,
        validTools: [],
        invalidTools: [],
        resolvedTools: I
    };
    let K = new Map;
    for (let E of I) K.set(E.name, E);
    let V = [],
        H = [],
        D = [],
        F = new Set;
    for (let E of G) {
        let {
            toolName: z
        } = gM(E);
        if (z === n3) {
            V.push(E);
            continue
        }
        let $ = K.get(z);
        if ($) {
            if (V.push(E), !F.has($)) D.push($), F.add($)
        } else H.push(E)
    }
    return {
        hasWildcard: !1,
        validTools: V,
        invalidTools: H,
        resolvedTools: D
    }
}

