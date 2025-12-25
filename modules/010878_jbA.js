function jbA(A, Q) {
    let B = A instanceof Error ? A.message : String(A);
    return `Error reconnecting to ${Q}: ${B}`
}

