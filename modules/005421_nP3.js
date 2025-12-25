function nP3(A) {
    return Object.entries(A).filter(([Q, B]) => {
        return Number.isNaN(Number.parseInt(Q, 10))
    }).map((Q) => Q[1])
}
