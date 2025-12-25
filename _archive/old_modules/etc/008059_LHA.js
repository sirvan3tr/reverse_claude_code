var LHA = U((hk5, S9A) => {
    function PS2(A) {
        return typeof A > "u" || A === null
    }

    function yk5(A) {
        return typeof A === "object" && A !== null
    }

    function vk5(A) {
        if (Array.isArray(A)) return A;
        else if (PS2(A)) return [];
        return [A]
    }

    function kk5(A, Q) {
        var B, G, Z, Y;
        if (Q) {
            Y = Object.keys(Q);
            for (B = 0, G = Y.length; B < G; B += 1) Z = Y[B], A[Z] = Q[Z]
        }
        return A
    }

    function bk5(A, Q) {
        var B = "",
            G;
        for (G = 0; G < Q; G += 1) B += A;
        return B
    }

    function fk5(A) {
        return A === 0 && Number.NEGATIVE_INFINITY === 1 / A
    }
    hk5.isNothing = PS2;
    hk5.isObject = yk5;
    hk5.toArray = vk5;
    hk5.repeat = bk5;
    hk5.isNegativeZero = fk5;
    hk5.extend = kk5
});
