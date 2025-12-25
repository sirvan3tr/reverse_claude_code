function GvB(A) {
    var Q;
    if (!A) return;
    return (Q = $U3(A).find((G) => G.scheme === "Bearer" && G.params.claims && G.params.error === "insufficient_claims")) === null || Q === void 0 ? void 0 : Q.params.claims
}
