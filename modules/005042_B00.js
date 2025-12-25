class B00 {
    constructor(A, Q, B) {
        this.minExponentialBackoff = A, this.maxExponentialBackoff = Q, this.exponentialDeltaBackoff = B
    }
    calculateDelay(A) {
        if (A === 0) return this.minExponentialBackoff;
        return Math.min(Math.pow(2, A - 1) * this.exponentialDeltaBackoff, this.maxExponentialBackoff)
    }
}
