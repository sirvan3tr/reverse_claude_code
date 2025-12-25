var vjB = U((JLG, yjB) => {
    function As1(A) {
        var Q = (A / 8 | 0) + (A % 8 === 0 ? 0 : 1);
        return Q
    }
    var CF3 = {
        ES256: As1(256),
        ES384: As1(384),
        ES512: As1(521)
    };

    function $F3(A) {
        var Q = CF3[A];
        if (Q) return Q;
        throw Error('Unknown algorithm "' + A + '"')
    }
    yjB.exports = $F3
});
