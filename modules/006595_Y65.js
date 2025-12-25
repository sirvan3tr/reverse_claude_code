function Y65(A) {
    let Q;
    try {
        Q = JSON.parse(A)
    } catch (B) {
        throw Error(`Invalid JSON in manifest.json: ${B instanceof Error?B.message:String(B)}`)
    }
    return j62(Q)
}

