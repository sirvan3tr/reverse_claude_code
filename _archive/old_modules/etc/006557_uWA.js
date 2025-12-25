var uWA = U((b8Z, T92) => {
    var Em = d8();
    Ck();
    U7();
    var VB5 = T92.exports = Em.hmac = Em.hmac || {};
    VB5.create = function() {
        var A = null,
            Q = null,
            B = null,
            G = null,
            Z = {};
        return Z.start = function(Y, J) {
            if (Y !== null)
                if (typeof Y === "string")
                    if (Y = Y.toLowerCase(), Y in Em.md.algorithms) Q = Em.md.algorithms[Y].create();
                    else throw Error('Unknown hash algorithm "' + Y + '"');
            else Q = Y;
            if (J === null) J = A;
            else {
                if (typeof J === "string") J = Em.util.createBuffer(J);
                else if (Em.util.isArray(J)) {
                    var X = J;
                    J = Em.util.createBuffer();
                    for (var I = 0; I < X.length; ++I) J.putByte(X[I])
                }
                var W = J.length();
                if (W > Q.blockLength) Q.start(), Q.update(J.bytes()), J = Q.digest();
                B = Em.util.createBuffer(), G = Em.util.createBuffer(), W = J.length();
                for (var I = 0; I < W; ++I) {
                    var X = J.at(I);
                    B.putByte(54 ^ X), G.putByte(92 ^ X)
                }
                if (W < Q.blockLength) {
                    var X = Q.blockLength - W;
                    for (var I = 0; I < X; ++I) B.putByte(54), G.putByte(92)
                }
                A = J, B = B.bytes(), G = G.bytes()
            }
            Q.start(), Q.update(B)
        }, Z.update = function(Y) {
            Q.update(Y)
        }, Z.getMac = function() {
            var Y = Q.digest().bytes();
            return Q.start(), Q.update(G), Q.update(Y), Q.digest()
        }, Z.digest = Z.getMac, Z
    }
});
