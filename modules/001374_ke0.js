function ke0(A, Q) {
    for (let B = 0; B < Q.length; B++)
        if (uuA(A, Q[B])) return B;
    return -1
}

