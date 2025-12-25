async function Or3(A) {
    let B = "",
        G = await Lr3(A);
    for (let Z = 0; Z < A; Z++) {
        let Y = G[Z] % 66;
        B += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._~" [Y]
    }
    return B
}
