var GZ2 = U((MIZ, BZ2) => {
    var qJ5 = (A, Q, B) => {
            let G = A.indexOf(Q);
            if (G === -1) return A;
            let Z = Q.length,
                Y = 0,
                J = "";
            do J += A.substr(Y, G - Y) + Q + B, Y = G + Z, G = A.indexOf(Q, Y); while (G !== -1);
            return J += A.substr(Y), J
        },
        NJ5 = (A, Q, B, G) => {
            let Z = 0,
                Y = "";
            do {
                let J = A[G - 1] === "\r";
                Y += A.substr(Z, (J ? G - 1 : G) - Z) + Q + (J ? `\r
` : `
`) + B, Z = G + 1, G = A.indexOf(`
`, Z)
            } while (G !== -1);
            return Y += A.substr(Z), Y
        };
    BZ2.exports = {
        stringReplaceAll: qJ5,
        stringEncaseCRLFWithFirstIndex: NJ5
    }
});
