function hp1(A, Q = ",", B = 67108736) {
    let Z = "";
    for (let Y of A) {
        let J = Z ? Q : "",
            X = J + Y;
        if (Z.length + X.length <= B) Z += X;
        else {
            let I = B - Z.length - J.length - 14;
            if (I > 0) Z += J + Y.slice(0, I) + "...[truncated]";
            else Z += "...[truncated]";
            return Z
        }
    }
    return Z
}
