function cw0(A) {
    let Q = vI(A),
        B = new Date(Date.UTC(Q.getFullYear(), Q.getMonth(), Q.getDate(), Q.getHours(), Q.getMinutes(), Q.getSeconds(), Q.getMilliseconds()));
    return B.setUTCFullYear(Q.getFullYear()), +A - +B
}
