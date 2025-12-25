function o07(A) {
    d0((Q) => {
        if (Q.tipsHistory === A) return Q;
        return {
            ...Q,
            tipsHistory: A
        }
    })
}

