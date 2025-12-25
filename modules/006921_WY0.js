var WY0 = U((WIZ, XG2) => {
    XG2.exports = function(Q, B) {
        return B = B || Object.create(null), [Q, B].reduce((G, Z) => {
            return Object.keys(Z).forEach((Y) => {
                G[Y] = Z[Y]
            }), G
        }, Object.create(null))
    }
});
