function bM0(A) {
    let Q = {};
    for (let B of A) {
        let G = B.indexOf(":");
        if (G === -1) throw Error(`Invalid header format: "${B}". Expected format: "Header-Name: value"`);
        let Z = B.substring(0, G).trim(),
            Y = B.substring(G + 1).trim();
        if (!Z) throw Error(`Invalid header: "${B}". Header name cannot be empty.`);
        Q[Z] = Y
    }
    return Q
}

