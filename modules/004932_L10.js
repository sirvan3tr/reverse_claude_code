var L10 = U((mfG, XfB) => {
    var nN3 = q21();
    XfB.exports = function(A, Q) {
        Q = Q || {};
        var B = nN3.decode(A, Q);
        if (!B) return null;
        var G = B.payload;
        if (typeof G === "string") try {
            var Z = JSON.parse(G);
            if (Z !== null && typeof Z === "object") G = Z
        } catch (Y) {}
        if (Q.complete === !0) return {
            header: B.header,
            payload: G,
            signature: B.signature
        };
        return G
    }
});
