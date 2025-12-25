function tr2(A) {
    let {
        title: Q,
        lines: B,
        footer: G,
        emptyMessage: Z,
        customContent: Y
    } = A, J = Q.length;
    if (Y !== void 0) J = Math.max(J, Y.width);
    else if (B.length === 0 && Z) J = Math.max(J, Z.length);
    else {
        let I = Math.max(0, ...B.map((W) => W.timestamp ? W.timestamp.length : 0));
        for (let W of B) {
            let K = I > 0 ? I : 0,
                V = W.text.length + (K > 0 ? K + 2 : 0);
            J = Math.max(J, V)
        }
    }
    if (G) J = Math.max(J, G.length);
    return J
}

