function G91(A, Q) {
    return Ye(A, (B, G) => {
        if (Array.isArray(B)) return B.map((Z) => G91(Z, Q));
        if (k8A(B)) return G91(B, Q);
        return Q(B, G, A)
    })
}

