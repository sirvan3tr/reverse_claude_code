function yK7(A) {
    let Q = A.toLowerCase();
    if (Q.includes("fetch") || Q.includes("network") || Q.includes("timeout")) return "network";
    if (Q.includes("auth") || Q.includes("token") || Q.includes("permission") || Q.includes("oauth") || Q.includes("not authenticated") || Q.includes("/login") || Q.includes("console account") || Q.includes("403")) return "auth";
    if (Q.includes("api") || Q.includes("rate limit") || Q.includes("500") || Q.includes("529")) return "api";
    return "other"
}

