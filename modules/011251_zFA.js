function zFA(A) {
    if (A.entry.source && typeof A.entry.source === "object" && "source" in A.entry.source && A.entry.source.source === "github" && typeof A.entry.source === "object" && "repo" in A.entry.source) return A.entry.source.repo;
    return null
}

