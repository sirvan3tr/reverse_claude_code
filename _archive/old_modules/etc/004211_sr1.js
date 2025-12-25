var sr1 = U((sD3) => {
    sD3.byteLength = lD3;
    sD3.toByteArray = nD3;
    sD3.fromByteArray = rD3;
    var yv = [],
        BR = [],
        cD3 = typeof Uint8Array < "u" ? Uint8Array : Array,
        or1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    for (qn = 0, rr1 = or1.length; qn < rr1; ++qn) yv[qn] = or1[qn], BR[or1.charCodeAt(qn)] = qn;
    var qn, rr1;
    BR[45] = 62;
    BR[95] = 63;

    function zjB(A) {
        var Q = A.length;
        if (Q % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
        var B = A.indexOf("=");
        if (B === -1) B = Q;
        var G = B === Q ? 0 : 4 - B % 4;
        return [B, G]
    }

    function lD3(A) {
        var Q = zjB(A),
            B = Q[0],
            G = Q[1];
        return (B + G) * 3 / 4 - G
    }

    function iD3(A, Q, B) {
        return (Q + B) * 3 / 4 - B
    }

    function nD3(A) {
        var Q, B = zjB(A),
            G = B[0],
            Z = B[1],
            Y = new cD3(iD3(A, G, Z)),
            J = 0,
            X = Z > 0 ? G - 4 : G,
            I;
        for (I = 0; I < X; I += 4) Q = BR[A.charCodeAt(I)] << 18 | BR[A.charCodeAt(I + 1)] << 12 | BR[A.charCodeAt(I + 2)] << 6 | BR[A.charCodeAt(I + 3)], Y[J++] = Q >> 16 & 255, Y[J++] = Q >> 8 & 255, Y[J++] = Q & 255;
        if (Z === 2) Q = BR[A.charCodeAt(I)] << 2 | BR[A.charCodeAt(I + 1)] >> 4, Y[J++] = Q & 255;
        if (Z === 1) Q = BR[A.charCodeAt(I)] << 10 | BR[A.charCodeAt(I + 1)] << 4 | BR[A.charCodeAt(I + 2)] >> 2, Y[J++] = Q >> 8 & 255, Y[J++] = Q & 255;
        return Y
    }

    function aD3(A) {
        return yv[A >> 18 & 63] + yv[A >> 12 & 63] + yv[A >> 6 & 63] + yv[A & 63]
    }

    function oD3(A, Q, B) {
        var G, Z = [];
        for (var Y = Q; Y < B; Y += 3) G = (A[Y] << 16 & 16711680) + (A[Y + 1] << 8 & 65280) + (A[Y + 2] & 255), Z.push(aD3(G));
        return Z.join("")
    }

    function rD3(A) {
        var Q, B = A.length,
            G = B % 3,
            Z = [],
            Y = 16383;
        for (var J = 0, X = B - G; J < X; J += Y) Z.push(oD3(A, J, J + Y > X ? X : J + Y));
        if (G === 1) Q = A[B - 1], Z.push(yv[Q >> 2] + yv[Q << 4 & 63] + "==");
        else if (G === 2) Q = (A[B - 2] << 8) + A[B - 1], Z.push(yv[Q >> 10] + yv[Q >> 4 & 63] + yv[Q << 2 & 63] + "=");
        return Z.join("")
    }
});
