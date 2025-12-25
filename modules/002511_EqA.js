function EqA(A, Q = 4) {
    return `$${A>0.5?ND8(A,100).toFixed(2):A.toFixed(Q)}`
}

