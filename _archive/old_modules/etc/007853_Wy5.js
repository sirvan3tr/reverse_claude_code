function Wy5() {
    let A = VP0();
    if (A.size === 0) return null;
    let Q = Array.from(A.values()).sort((B, G) => G.invokedAt - B.invokedAt).map((B) => ({
        name: B.skillName,
        path: B.skillPath,
        content: B.content
    }));
    return Q4({
        type: "invoked_skills",
        skills: Q
    })
}
