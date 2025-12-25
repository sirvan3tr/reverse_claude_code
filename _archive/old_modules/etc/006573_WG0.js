var WG0 = U((t8Z, N42) => {
    var I2A = d8();
    U7();
    I2A.mgf = I2A.mgf || {};
    var T95 = N42.exports = I2A.mgf.mgf1 = I2A.mgf1 = I2A.mgf1 || {};
    T95.create = function(A) {
        var Q = {
            generate: function(B, G) {
                var Z = new I2A.util.ByteBuffer,
                    Y = Math.ceil(G / A.digestLength);
                for (var J = 0; J < Y; J++) {
                    var X = new I2A.util.ByteBuffer;
                    X.putInt32(J), A.start(), A.update(B + X.getBytes()), Z.putBuffer(A.digest())
                }
                return Z.truncate(Z.length() - G), Z.getBytes()
            }
        };
        return Q
    }
});
