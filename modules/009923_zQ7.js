function zQ7(A, Q) {
    for (let B in A)
        if (Object.prototype.hasOwnProperty.call(A, B) && Q(A[B])) return B;
    return
}

