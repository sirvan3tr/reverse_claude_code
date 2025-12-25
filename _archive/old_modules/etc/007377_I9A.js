var I9A = U((Mz2) => {
    var sSA = Mz2,
        tU5 = XD(),
        eU5 = ["double", "float", "int32", "uint32", "sint32", "fixed32", "sfixed32", "int64", "uint64", "sint64", "fixed64", "sfixed64", "bool", "string", "bytes"];

    function tSA(A, Q) {
        var B = 0,
            G = {};
        Q |= 0;
        while (B < A.length) G[eU5[B + Q]] = A[B++];
        return G
    }
    sSA.basic = tSA([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2, 2]);
    sSA.defaults = tSA([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, !1, "", tU5.emptyArray, null]);
    sSA.long = tSA([0, 0, 0, 1, 1], 7);
    sSA.mapKey = tSA([0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0, 2], 2);
    sSA.packed = tSA([1, 5, 0, 0, 0, 5, 5, 0, 0, 0, 1, 1, 0])
});
