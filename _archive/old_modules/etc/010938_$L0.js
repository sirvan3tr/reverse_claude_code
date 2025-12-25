var $L0 = U((XtY, DG9) => {
    DG9.exports = function(Q, B, G) {
        let Z = Q + B - G,
            Y = Math.abs(Z - Q),
            J = Math.abs(Z - B),
            X = Math.abs(Z - G);
        if (Y <= J && Y <= X) return Q;
        if (J <= X) return B;
        return G
    }
});
