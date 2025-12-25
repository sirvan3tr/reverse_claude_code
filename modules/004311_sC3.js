function sC3(A) {
    let Q = Object.assign(Object.assign({}, A.headers), A.body);
    if (A.hasNullableType && Object.getOwnPropertyNames(Q).length === 0) return A.shouldWrapBody ? {
        body: null
    } : null;
    else return A.shouldWrapBody ? Object.assign(Object.assign({}, A.headers), {
        body: A.body
    }) : Q
}

