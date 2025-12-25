var aU1 = U((gb7, tAQ) => {
    var sAQ = rAQ();
    tAQ.exports = j14;

    function j14(A) {
        var Q = !1;
        return sAQ(function() {
                Q = !0
            }),
            function(G, Z) {
                if (Q) A(G, Z);
                else sAQ(function() {
                    A(G, Z)
                })
            }
    }
});
