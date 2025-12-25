function GuB(A) {
    if (typeof A !== "string") return !1;
    let Q = new Date(A);
    return !isNaN(Q.getTime()) && Q.toISOString() === A
}
