function $WB() {
    let A = {};
    for (let Q of ttA) A[Q.id] = {
        explored: 0,
        total: 0
    };
    return A
}
