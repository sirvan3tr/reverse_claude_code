function H$1(A, Q, {
    ignoreNonConfigurable: B = !1
} = {}) {
    let {
        name: G
    } = A;
    for (let Z of Reflect.ownKeys(Q)) od9(A, Q, Z, B);
    return sd9(A, Q), Qp9(A, Q, G), A
}
