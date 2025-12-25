var wm0 = U((JR7, Um0) => {
    Um0.exports = Cm0;
    Cm0.sync = Ud9;
    var zm0 = LA("fs");

    function Cm0(A, Q, B) {
        zm0.stat(A, function(G, Z) {
            B(G, G ? !1 : $m0(Z, Q))
        })
    }

    function Ud9(A, Q) {
        return $m0(zm0.statSync(A), Q)
    }

    function $m0(A, Q) {
        return A.isFile() && wd9(A, Q)
    }

    function wd9(A, Q) {
        var {
            mode: B,
            uid: G,
            gid: Z
        } = A, Y = Q.uid !== void 0 ? Q.uid : process.getuid && process.getuid(), J = Q.gid !== void 0 ? Q.gid : process.getgid && process.getgid(), X = parseInt("100", 8), I = parseInt("010", 8), W = parseInt("001", 8), K = X | I, V = B & W || B & I && Z === J || B & X && G === Y || B & K && Y === 0;
        return V
    }
});
