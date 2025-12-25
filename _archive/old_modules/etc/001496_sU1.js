var sU1 = U((db7, B1Q) => {
    B1Q.exports = v14;

    function v14(A, Q) {
        var B = !Array.isArray(A),
            G = {
                index: 0,
                keyedList: B || Q ? Object.keys(A) : null,
                jobs: {},
                results: B ? {} : [],
                size: B ? Object.keys(A).length : A.length
            };
        if (Q) G.keyedList.sort(B ? Q : function(Z, Y) {
            return Q(A[Z], A[Y])
        });
        return G
    }
});
