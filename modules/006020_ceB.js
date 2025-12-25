var ceB = U((VTA, peB) => {
    Object.defineProperty(VTA, "__esModule", {
        value: !0
    });
    var aIA = boB(),
        Vr3 = ueB(),
        C30 = m8(),
        meB = new C30.Name("fullFormats"),
        Hr3 = new C30.Name("fastFormats"),
        $30 = (A, Q = {
            keywords: !0
        }) => {
            if (Array.isArray(Q)) return deB(A, Q, aIA.fullFormats, meB), A;
            let [B, G] = Q.mode === "fast" ? [aIA.fastFormats, Hr3] : [aIA.fullFormats, meB], Z = Q.formats || aIA.formatNames;
            if (deB(A, Z, B, G), Q.keywords)(0, Vr3.default)(A);
            return A
        };
    $30.get = (A, Q = "full") => {
        let G = (Q === "fast" ? aIA.fastFormats : aIA.fullFormats)[A];
        if (!G) throw Error(`Unknown format "${A}"`);
        return G
    };

    function deB(A, Q, B, G) {
        var Z, Y;
        (Z = (Y = A.opts.code).formats) !== null && Z !== void 0 || (Y.formats = C30._`require("ajv-formats/dist/formats").${G}`);
        for (let J of Q) A.addFormat(J, B[J])
    }
    peB.exports = VTA = $30;
    Object.defineProperty(VTA, "__esModule", {
        value: !0
    });
    VTA.default = $30
});

