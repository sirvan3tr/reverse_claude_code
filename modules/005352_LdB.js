function LdB(A) {
    for (var Q = 1; Q < arguments.length; Q++) {
        var B = arguments[Q] != null ? arguments[Q] : {};
        Q % 2 ? NdB(Object(B), !0).forEach(function(G) {
            OP3(A, G, B[G])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(A, Object.getOwnPropertyDescriptors(B)) : NdB(Object(B)).forEach(function(G) {
            Object.defineProperty(A, G, Object.getOwnPropertyDescriptor(B, G))
        })
    }
    return A
}

