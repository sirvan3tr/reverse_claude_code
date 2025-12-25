var pa = U((a6Z, GB2) => {
    var r15 = Sw().fromPromise,
        BB2 = Q2A();

    function s15(A) {
        return BB2.access(A).then(() => !0).catch(() => !1)
    }
    GB2.exports = {
        pathExists: r15(s15),
        pathExistsSync: BB2.existsSync
    }
});
