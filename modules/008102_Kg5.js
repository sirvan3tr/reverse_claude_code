function Kg5(A) {
    let {
        name: Q,
        description: B,
        model: G
    } = A;
    if (!Q || typeof Q !== "string") return 'Missing required "name" field in frontmatter';
    if (!B || typeof B !== "string") return 'Missing required "description" field in frontmatter';
    if (G && typeof G === "string" && !$ZA.includes(G)) return `Invalid model "${G}". Valid options: ${$ZA.join(", ")}`;
    return "Unknown parsing error"
}

