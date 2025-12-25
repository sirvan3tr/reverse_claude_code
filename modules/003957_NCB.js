function NCB(A) {
    let Q = [],
        B = "",
        G = 0;
    for (let Y = 0; Y < A.length; Y++) {
        let J = A[Y];
        if (J === "{") G++, B += J;
        else if (J === "}") G--, B += J;
        else if (J === "," && G === 0) {
            let X = B.trim();
            if (X) Q.push(X);
            B = ""
        } else B += J
    }
    let Z = B.trim();
    if (Z) Q.push(Z);
    return Q.filter((Y) => Y.length > 0).flatMap((Y) => LCB(Y))
}

