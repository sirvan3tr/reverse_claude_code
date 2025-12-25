var R10 = U((lfG, DfB) => {
    var aN3 = rC1();
    DfB.exports = function(A, Q) {
        var B = Q || Math.floor(Date.now() / 1000);
        if (typeof A === "string") {
            var G = aN3(A);
            if (typeof G > "u") return;
            return Math.floor(B + G / 1000)
        } else if (typeof A === "number") return B + A;
        else return
    }
});
