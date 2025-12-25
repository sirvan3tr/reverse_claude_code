function IA2({
    requestedResource: A,
    configuredResource: Q
}) {
    let B = typeof A === "string" ? new URL(A) : new URL(A.href),
        G = typeof Q === "string" ? new URL(Q) : new URL(Q.href);
    if (B.origin !== G.origin) return !1;
    if (B.pathname.length < G.pathname.length) return !1;
    let Z = B.pathname.endsWith("/") ? B.pathname : B.pathname + "/",
        Y = G.pathname.endsWith("/") ? G.pathname : G.pathname + "/";
    return Z.startsWith(Y)
}
