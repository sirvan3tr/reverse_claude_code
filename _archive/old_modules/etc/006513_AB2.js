var AB2 = U((l15, C70) => {
    var sQ2 = Q2A(),
        {
            checkPath: tQ2
        } = rQ2(),
        eQ2 = (A) => {
            let Q = {
                mode: 511
            };
            if (typeof A === "number") return A;
            return {
                ...Q,
                ...A
            }.mode
        };
    l15.makeDir = async (A, Q) => {
        return tQ2(A), sQ2.mkdir(A, {
            mode: eQ2(Q),
            recursive: !0
        })
    };
    l15.makeDirSync = (A, Q) => {
        return tQ2(A), sQ2.mkdirSync(A, {
            mode: eQ2(Q),
            recursive: !0
        })
    }
});
