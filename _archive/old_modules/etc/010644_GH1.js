function GH1(A) {
    if (A instanceof Error) {
        let Q = Error(c4A(A.message));
        if (A.stack) Q.stack = c4A(A.stack);
        t(Q)
    } else {
        let Q = c4A(String(A));
        t(Error(Q))
    }
}
