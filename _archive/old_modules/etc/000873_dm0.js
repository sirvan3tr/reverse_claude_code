var dm0 = U((FR7, mm0) => {
    var Y$1 = LA("fs"),
        yd9 = um0();

    function vd9(A) {
        let B = Buffer.alloc(150),
            G;
        try {
            G = Y$1.openSync(A, "r"), Y$1.readSync(G, B, 0, 150, 0), Y$1.closeSync(G)
        } catch (Z) {}
        return yd9(B.toString())
    }
    mm0.exports = vd9
});
