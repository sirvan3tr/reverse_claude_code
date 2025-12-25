function Mr2(A, Q) {
    let B = new RegExp(`^"?${Q}@[^:]+:\\s*\\n\\s+version\\s+"([^"]+)"`, "m");
    return A.match(B)?.[1] ?? null
}

