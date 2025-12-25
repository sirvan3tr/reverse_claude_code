function dw3(A) {
    let {
        skus: Q,
        libraryName: B,
        libraryVersion: G,
        extensionName: Z,
        extensionVersion: Y
    } = A, J = new Map([
        [0, [B, G]],
        [2, [Z, Y]]
    ]), X = [];
    if (Q?.length) {
        if (X = Q.split(FkB), X.length < 4) return Q
    } else X = Array.from({
        length: 4
    }, () => EkB);
    return J.forEach((I, W) => {
        if (I.length === 2 && I[0]?.length && I[1]?.length) pw3({
            skuArr: X,
            index: W,
            skuName: I[0],
            skuVersion: I[1]
        })
    }), X.join(FkB)
}

