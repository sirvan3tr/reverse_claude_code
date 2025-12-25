function G8A(A) {
    var Q = -1,
        B = A == null ? 0 : A.length;
    this.clear();
    while (++Q < B) {
        var G = A[Q];
        this.set(G[0], G[1])
    }
}
