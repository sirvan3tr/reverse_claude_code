var uB2 = U((B8Z, gB2) => {
    var p05 = Sw().fromPromise,
        kB2 = Q2A(),
        bB2 = LA("path"),
        fB2 = zP(),
        hB2 = sTA(),
        yB2 = p05(async function(Q) {
            let B;
            try {
                B = await kB2.readdir(Q)
            } catch {
                return fB2.mkdirs(Q)
            }
            return Promise.all(B.map((G) => hB2.remove(bB2.join(Q, G))))
        });

    function vB2(A) {
        let Q;
        try {
            Q = kB2.readdirSync(A)
        } catch {
            return fB2.mkdirsSync(A)
        }
        Q.forEach((B) => {
            B = bB2.join(A, B), hB2.removeSync(B)
        })
    }
    gB2.exports = {
        emptyDirSync: vB2,
        emptydirSync: vB2,
        emptyDir: yB2,
        emptydir: yB2
    }
});
