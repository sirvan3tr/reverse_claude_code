async function Ko5(A, Q) {
    let {
        stagingPath: B,
        installPath: G
    } = tC0(A), {
        executable: Z
    } = _b(), Y = B, J = !Up2(A) || Q;
    if (J) {
        k(Q ? `Force reinstalling native installer version ${A}` : `Downloading native installer version ${A}`);
        let X = await Ip2(A, Y);
        Wo5(Y, G, X)
    } else k(`Version ${A} already installed, updating symlink`);
    return Ho5(Z), Do5(Z, G), J
}

