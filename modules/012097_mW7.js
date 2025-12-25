function mW7(A) {
    let Q = new Set([...A.values()].map((B) => B.parentUuid).filter((B) => B !== null));
    return [...A.values()].filter((B) => !Q.has(B.uuid))
}

