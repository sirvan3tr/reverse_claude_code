function Mw1(A, Q, B, G, Z) {
    if (o1.isFunction(G)) return G.call(this, Q, B);
    if (Z) Q = B;
    if (!o1.isString(Q)) return;
    if (o1.isString(G)) return Q.indexOf(G) !== -1;
    if (o1.isRegExp(G)) return G.test(Q)
}

