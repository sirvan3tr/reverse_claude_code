var gC1 = U((Fu0) => {
    Object.defineProperty(Fu0, "__esModule", {
        value: !0
    });
    Fu0.timestamp = void 0;
    var Ck9 = DgA(),
        $k9 = nf();

    function Uk9(A) {
        if (A === void 0) A = Ck9.dateTimestampProvider;
        return $k9.map(function(Q) {
            return {
                value: Q,
                timestamp: A.now()
            }
        })
    }
    Fu0.timestamp = Uk9
});
