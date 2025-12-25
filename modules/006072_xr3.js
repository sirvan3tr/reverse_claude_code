function xr3(A, Q, B, G) {
    let {
        client_id: Z,
        client_secret: Y
    } = Q;
    switch (A) {
        case "client_secret_basic":
            yr3(Z, Y, B);
            return;
        case "client_secret_post":
            vr3(Z, Y, G);
            return;
        case "none":
            kr3(Z, G);
            return;
        default:
            throw Error(`Unsupported client authentication method: ${A}`)
    }
}

