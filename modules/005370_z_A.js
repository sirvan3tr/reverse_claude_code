function z_A(A, Q) {
    let B = 0,
        G = 0;
    if (A.length === 0 && Q) B = Q.split(/\r?\n/).length;
    else B = A.reduce((Z, Y) => Z + Y.lines.filter((J) => J.startsWith("+")).length, 0), G = A.reduce((Z, Y) => Z + Y.lines.filter((J) => J.startsWith("-")).length, 0);
    mF1(B, G), cF1()?.add(B, {
        type: "added"
    }), cF1()?.add(G, {
        type: "removed"
    }), n("tengu_file_changed", {
        lines_added: B,
        lines_removed: G
    })
}

