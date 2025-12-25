var XU0 = U((gt5) => {
    var U4A = 256,
        YK1 = [],
        ZK1;
    while (U4A--) YK1[U4A] = (U4A + 256).toString(16).substring(1);

    function ht5() {
        var A = 0,
            Q, B = "";
        if (!ZK1 || U4A + 16 > 256) {
            ZK1 = Array(A = 256);
            while (A--) ZK1[A] = 256 * Math.random() | 0;
            A = U4A = 0
        }
        for (; A < 16; A++) {
            if (Q = ZK1[U4A + A], A == 6) B += YK1[Q & 15 | 64];
            else if (A == 8) B += YK1[Q & 63 | 128];
            else B += YK1[Q];
            if (A & 1 && A > 1 && A < 11) B += "-"
        }
        return U4A++, B
    }
    gt5.v4 = ht5
});
