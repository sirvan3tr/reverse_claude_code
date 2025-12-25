function gr3(A, Q = "", B = {}) {
    if (Q.endsWith("/")) Q = Q.slice(0, -1);
    return B.prependPathname ? `${Q}/.well-known/${A}` : `/.well-known/${A}${Q}`
}
