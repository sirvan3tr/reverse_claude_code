function m$3(A) {
    if (A instanceof Uint8Array) return Ve1.from(Buffer.from(A));
    else if (oQ1(A)) return rxB(A.stream());
    else return rxB(A)
}
