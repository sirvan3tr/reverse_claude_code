function bP3(A) {
    let Q = Object.keys(A),
        B = Q.map((G) => A[G]);
    return Promise.all(B).then((G) => {
        let Z = {};
        for (let Y = 0; Y < Q.length; Y++) Z[Q[Y]] = G[Y];
        return Z
    })
}

