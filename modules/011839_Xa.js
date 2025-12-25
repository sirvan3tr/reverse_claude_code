function Xa(A) {
    let Q = _D1(A) ? A : yK9(t1(), A),
        B = jA(),
        G = String.fromCharCode(8239),
        Z = /^(.+)([ \u202F])(AM|PM)(\.png)$/,
        Y = jD1(Q).match(Z);
    if (Y) {
        if (B.existsSync(Q)) return Q;
        let J = Y[2],
            X = J === " " ? G : " ",
            I = Q.replace(`${J}${Y[3]}${Y[4]}`, `${X}${Y[3]}${Y[4]}`);
        if (B.existsSync(I)) return I
    }
    return Q
}

