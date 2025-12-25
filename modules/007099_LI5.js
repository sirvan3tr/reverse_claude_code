function LI5(A) {
    let {
        frontmatter: Q,
        content: B
    } = NV(A);
    if (!Q.paths) return {
        content: B
    };
    let G = NCB(Q.paths).map((Z) => {
        return Z.endsWith("/**") ? Z.slice(0, -3) : Z
    }).filter((Z) => Z.length > 0);
    if (G.length === 0 || G.every((Z) => Z === "**")) return {
        content: B
    };
    return {
        content: B,
        paths: G
    }
}

