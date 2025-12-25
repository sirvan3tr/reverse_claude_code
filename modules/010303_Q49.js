function Q49({
    query: A,
    allowed_domains: Q,
    blocked_domains: B
}, {
    verbose: G
}) {
    if (!A) return null;
    let Z = "";
    if (A) Z += `"${A}"`;
    if (G) {
        if (Q && Q.length > 0) Z += `, only allowing domains: ${Q.join(", ")}`;
        if (B && B.length > 0) Z += `, blocking domains: ${B.join(", ")}`
    }
    return Z
}

