function xD1(A, Q) {
    let B = Q?.server,
        G = B ? B7(B) : void 0,
        Z = G ? `mcp__${G}__` : "mcp__";
    return A.filter((J) => J.name.startsWith(Z)).map((J) => {
        let X = jF(J.name);
        return {
            server: X?.serverName || "unknown",
            name: X?.toolName || J.name,
            description: typeof J.description === "function" ? void 0 : J.description || "",
            fullName: J.name
        }
    })
}
