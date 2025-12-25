function w65(A, Q, B) {
    if (x51(A)) {
        let Z = Ko(A),
            Y = Ko(Z),
            J = BKA(Z),
            X = Y.startsWith(Q) ? Y.slice(Q.length).replace(/^\//, "") : "",
            I = X ? X.split("/").join(":") : "";
        return I ? `${B}:${I}:${J}` : `${B}:${J}`
    } else {
        let Z = Ko(A),
            Y = BKA(A).replace(/\.md$/, ""),
            J = Z.startsWith(Q) ? Z.slice(Q.length).replace(/^\//, "") : "",
            X = J ? J.split("/").join(":") : "";
        return X ? `${B}:${X}:${Y}` : `${B}:${Y}`
    }
}

