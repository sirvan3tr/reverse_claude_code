var fG2 = U((NY5) => {
    var bG2 = xG2(),
        qY5 = kG2();
    NY5.parse = function(Q, B) {
        return new bG2(B).parse(Q)
    };
    NY5.parseFragment = function(Q, B, G) {
        if (typeof Q === "string") G = B, B = Q, Q = null;
        return new bG2(G).parseFragment(B, Q)
    };
    NY5.serialize = function(A, Q) {
        return new qY5(A, Q).serialize()
    }
});
