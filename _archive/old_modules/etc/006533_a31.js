var a31 = U((H8Z, R22) => {
    var qQ5 = Sw().fromCallback,
        eTA = nD(),
        O22 = LA("path"),
        M22 = zP(),
        NQ5 = pa().pathExists;

    function LQ5(A, Q, B, G) {
        if (typeof B === "function") G = B, B = "utf8";
        let Z = O22.dirname(A);
        NQ5(Z, (Y, J) => {
            if (Y) return G(Y);
            if (J) return eTA.writeFile(A, Q, B, G);
            M22.mkdirs(Z, (X) => {
                if (X) return G(X);
                eTA.writeFile(A, Q, B, G)
            })
        })
    }

    function OQ5(A, ...Q) {
        let B = O22.dirname(A);
        if (eTA.existsSync(B)) return eTA.writeFileSync(A, ...Q);
        M22.mkdirsSync(B), eTA.writeFileSync(A, ...Q)
    }
    R22.exports = {
        outputFile: qQ5(LQ5),
        outputFileSync: OQ5
    }
});
