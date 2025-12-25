function vH(...A) {
    if (A.length === 0) return Nc1;
    if (A.length === 1) return `${Nc1}${A[0]}`;
    let Q = A.slice(0, -1),
        B = A[A.length - 1];
    return `${Nc1}${Q.join(l1A)}${B}`
}

