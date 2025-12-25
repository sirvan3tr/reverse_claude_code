function cv(A) {
    if (!A) throw YQ(vn);
    let Q = A.split(Vu.CLIENT_INFO_SEPARATOR, 2);
    return {
        uid: Q[0],
        utid: Q.length < 2 ? c0.EMPTY_STRING : Q[1]
    }
}
