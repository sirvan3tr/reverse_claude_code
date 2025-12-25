var sJ2 = U((oJ2) => {
    Object.defineProperty(oJ2, "__esModule", {
        value: !0
    });
    oJ2.getMapping = void 0;
    var PW5 = uJ2(),
        SW5 = iJ2(),
        xW5 = FG1(),
        nJ2 = -10,
        aJ2 = 20,
        yW5 = Array.from({
            length: 31
        }, (A, Q) => {
            if (Q > 10) return new SW5.LogarithmMapping(Q - 10);
            return new PW5.ExponentMapping(Q - 10)
        });

    function vW5(A) {
        if (A > aJ2 || A < nJ2) throw new xW5.MappingError(`expected scale >= ${nJ2} && <= ${aJ2}, got: ${A}`);
        return yW5[A + 10]
    }
    oJ2.getMapping = vW5
});
