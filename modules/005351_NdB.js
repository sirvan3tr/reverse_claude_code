function NdB(A, Q) {
    var B = Object.keys(A);
    if (Object.getOwnPropertySymbols) {
        var G = Object.getOwnPropertySymbols(A);
        Q && (G = G.filter(function(Z) {
            return Object.getOwnPropertyDescriptor(A, Z).enumerable
        })), B.push.apply(B, G)
    }
    return B
}

