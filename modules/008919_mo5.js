function mo5(A, {
    getFn: Q = P6.getFn,
    fieldNormWeight: B = P6.fieldNormWeight
} = {}) {
    let {
        keys: G,
        records: Z
    } = A, Y = new kW1({
        getFn: Q,
        fieldNormWeight: B
    });
    return Y.setKeys(G), Y.setIndexRecords(Z), Y
}

