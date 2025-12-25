function aF0({
    tools: A,
    isBuiltIn: Q,
    isAsync: B = !1
}) {
    return A.filter((G) => {
        if (G.name.startsWith("mcp__")) return !0;
        if (lyA.has(G.name)) return !1;
        if (!Q && Nv2.has(G.name)) return !1;
        if (B && !Lv2.has(G.name)) return !1;
        return !0
    })
}

