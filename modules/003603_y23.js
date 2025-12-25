function y23(A) {
    let Q = hFB(A);
    if (!Q) return;
    let B = qA1.get(A);
    if (B && Date.now() - B < j23) {
        qA1.delete(A);
        return
    }
    k(`Detected change to ${A}`), lYA.forEach((G) => G(Q))
}

