function btA(A) {
    let Q = A.match(/rgb\(\s?(\d+),\s?(\d+),\s?(\d+)\s?\)/);
    if (Q) {
        let B = parseInt(Q[1], 10),
            G = parseInt(Q[2], 10),
            Z = parseInt(Q[3], 10),
            Y = ps8.rgb(B, G, Z)("X");
        return Y.slice(0, Y.indexOf("X"))
    }
    return "\x1B[35m"
}
