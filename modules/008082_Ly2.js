var Ly2 = U((QkZ, Ny2) => {
    var qy2 = wy2();
    Ny2.exports = function(Q, B) {
        if (Q) {
            B.then(function(G) {
                qy2(function() {
                    Q(null, G)
                })
            }, function(G) {
                qy2(function() {
                    Q(G)
                })
            });
            return
        } else return B
    }
});
