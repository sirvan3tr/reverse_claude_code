function uQ1(A) {
    return A.reduce((Q, B) => {
        if (process.env[B]) Q.assigned.push(B);
        else Q.missing.push(B);
        return Q
    }, {
        missing: [],
        assigned: []
    })
}

