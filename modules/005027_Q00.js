class Q00 {
    calculateDelay(A, Q) {
        if (!A) return Q;
        let B = Math.round(parseFloat(A) * 1000);
        if (isNaN(B)) B = new Date(A).valueOf() - new Date().valueOf();
        return Math.max(Q, B)
    }
}
