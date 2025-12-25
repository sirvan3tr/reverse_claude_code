var fHB = U((LKG, bHB) => {
    var B03 = vHB(),
        G03 = Array.prototype.concat,
        Z03 = Array.prototype.slice,
        kHB = bHB.exports = function(Q) {
            var B = [];
            for (var G = 0, Z = Q.length; G < Z; G++) {
                var Y = Q[G];
                if (B03(Y)) B = G03.call(B, Z03.call(Y));
                else B.push(Y)
            }
            return B
        };
    kHB.wrap = function(A) {
        return function() {
            return A(kHB(arguments))
        }
    }
});
