function ZA9(A) {
    let Q = WV1.INITIAL_DELAY_MS * Math.pow(WV1.BACKOFF_MULTIPLIER, A);
    return Math.min(Q, WV1.MAX_DELAY_MS)
}

