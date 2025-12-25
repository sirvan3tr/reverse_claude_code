function UdB(A, Q) {
    var B;
    if (!A || !Q || A[A.length - 1] != Q[Q.length - 1]) return "";
    for (B = 0; B < A.length && B < Q.length; B++)
        if (A[A.length - (B + 1)] != Q[Q.length - (B + 1)]) return A.slice(-B);
    return A.slice(-B)
}

