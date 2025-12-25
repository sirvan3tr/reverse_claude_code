function k2A(A) {
    let Q = ym(A.max, A.maxSize);
    return Q.load(A.dump()), Q
}

