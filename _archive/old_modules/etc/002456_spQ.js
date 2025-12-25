var spQ = U((V1G, rpQ) => {
    var xK8 = LA("node:assert"),
        {
            URLSerializer: opQ
        } = vU(),
        {
            isValidHeaderName: yK8
        } = KN();

    function vK8(A, Q, B = !1) {
        let G = opQ(A, B),
            Z = opQ(Q, B);
        return G === Z
    }

    function kK8(A) {
        xK8(A !== null);
        let Q = [];
        for (let B of A.split(","))
            if (B = B.trim(), yK8(B)) Q.push(B);
        return Q
    }
    rpQ.exports = {
        urlEquals: vK8,
        getFieldValues: kK8
    }
});
