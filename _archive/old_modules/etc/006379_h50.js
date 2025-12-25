function h50(A) {
    if (!A) return;
    if ("scope" in A && typeof A.scope === "string") return A.scope;
    if ("default_scope" in A && typeof A.default_scope === "string") return A.default_scope;
    if (A.scopes_supported && Array.isArray(A.scopes_supported)) return A.scopes_supported.join(" ");
    return
}
