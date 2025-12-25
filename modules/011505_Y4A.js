function Y4A(A, Q) {
    return Q.some((B) => B.name === A || B.userFacingName() === A || B.aliases?.includes(A))
}

