function luA(A, Q) {
    if (Q.streaming) {
        if (!A.getClientKey()) throw Error("Must specify clientKey to enable streaming");
        if (Q.payload) vU1(A, !0);
        ce9(A)
    }
}
