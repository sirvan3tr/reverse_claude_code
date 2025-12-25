function Y00(A, Q) {
    if (!Q) Q = BMA;
    if (new RegExp(`${A}/?$`).test(Q)) return Q;
    if (Q.endsWith("/")) return Q + A;
    else return `${Q}/${A}`
}

