var sTA = U((Q8Z, xB2) => {
    var c31 = nD(),
        u05 = Sw().fromCallback,
        SB2 = PB2();

    function m05(A, Q) {
        if (c31.rm) return c31.rm(A, {
            recursive: !0,
            force: !0
        }, Q);
        SB2(A, Q)
    }

    function d05(A) {
        if (c31.rmSync) return c31.rmSync(A, {
            recursive: !0,
            force: !0
        });
        SB2.sync(A)
    }
    xB2.exports = {
        remove: u05(m05),
        removeSync: d05
    }
});
