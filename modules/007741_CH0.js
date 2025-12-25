async function CH0(A) {
    let Q = await WP(),
        B = A.session_context.sources.find((Z) => Z.type === "git_repository");
    if (!B?.url) return k(Q ? "Session has no associated repository, proceeding without validation" : "Session has no repo requirement and not in git directory, proceeding"), {
        status: "no_repo_required"
    };
    let G = bBA(B.url);
    if (!G) return {
        status: "no_repo_required"
    };
    if (k(`Session is for repository: ${G}, current repo: ${Q??"none"}`), !Q) return {
        status: "not_in_repo",
        sessionRepo: G,
        currentRepo: null
    };
    if (Q.toLowerCase() === G.toLowerCase()) return {
        status: "match",
        sessionRepo: G,
        currentRepo: Q
    };
    return {
        status: "mismatch",
        sessionRepo: G,
        currentRepo: Q
    }
}
