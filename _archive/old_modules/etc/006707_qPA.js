function qPA(A, Q) {
    let B = jA();
    if (!B.existsSync(Q)) B.mkdirSync(Q);
    let G = B.readdirSync(A);
    for (let Z of G) {
        let Y = H3(A, Z.name),
            J = H3(Q, Z.name);
        if (Z.isDirectory()) qPA(Y, J);
        else if (Z.isFile()) B.copyFileSync(Y, J);
        else if (Z.isSymbolicLink()) {
            let X = B.readlinkSync(Y),
                I;
            try {
                I = B.realpathSync(Y)
            } catch {
                B.symlinkSync(X, J);
                continue
            }
            let W;
            try {
                W = B.realpathSync(A)
            } catch {
                W = A
            }
            let K = W.endsWith(J82) ? W : W + J82;
            if (I.startsWith(K) || I === W) {
                let V = Y82(W, I),
                    H = H3(Q, V),
                    D = Y82(W82(J), H);
                B.symlinkSync(D, J)
            } else B.symlinkSync(I, J)
        }
    }
}
