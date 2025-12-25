var K$1 = U((CR7, M3A) => {
    var rm0 = LA("child_process"),
        I$1 = im0(),
        W$1 = om0();

    function sm0(A, Q, B) {
        let G = I$1(A, Q, B),
            Z = rm0.spawn(G.command, G.args, G.options);
        return W$1.hookChildProcess(Z, G), Z
    }

    function ld9(A, Q, B) {
        let G = I$1(A, Q, B),
            Z = rm0.spawnSync(G.command, G.args, G.options);
        return Z.error = Z.error || W$1.verifyENOENTSync(Z.status, G), Z
    }
    M3A.exports = sm0;
    M3A.exports.spawn = sm0;
    M3A.exports.sync = ld9;
    M3A.exports._parse = I$1;
    M3A.exports._enoent = W$1
});

