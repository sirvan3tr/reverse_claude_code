function cyA(A) {
    let Q = /\bultrathink\b/i.test(A);
    return {
        tokens: Q ? iF0.ULTRATHINK : iF0.NONE,
        level: Q ? "high" : "none"
    }
}

