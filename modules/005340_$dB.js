function $dB(A, Q) {
    var B;
    for (B = 0; B < A.length && B < Q.length; B++)
        if (A[B] != Q[B]) return A.slice(0, B);
    return A.slice(0, B)
}

