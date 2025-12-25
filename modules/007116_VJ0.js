function VJ0(A) {
    let Q = A.split(/(\r\n|\n|\r)/),
        B = "";
    for (let G = 0; G < Q.length; G++) {
        let Z = Q[G];
        if (Z !== void 0)
            if (G % 2 === 0) B += Z.replace(/\s+$/, "");
            else B += Z
    }
    return B
}

