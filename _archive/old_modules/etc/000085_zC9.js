function zC9(A, Q) {
    var B = this.__data__,
        G = pp(B, A);
    if (G < 0) ++this.size, B.push([A, Q]);
    else B[G][1] = Q;
    return this
}
