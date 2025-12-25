var Y1Q = U((cb7, Z1Q) => {
    var h14 = rU1(),
        g14 = sU1(),
        u14 = tU1();
    Z1Q.exports = m14;

    function m14(A, Q, B) {
        var G = g14(A);
        while (G.index < (G.keyedList || A).length) h14(A, Q, G, function(Z, Y) {
            if (Z) {
                B(Z, Y);
                return
            }
            if (Object.keys(G.jobs).length === 0) {
                B(null, G.results);
                return
            }
        }), G.index++;
        return u14.bind(G, B)
    }
});
