function qk2(A, Q, B = []) {
    let G = [],
        Z = !1;
    for (let Y = 0; Y < A.length; Y++) {
        let J = A[Y];
        if (J === void 0 || J === null) continue;
        if (J.startsWith("-")) {
            let X = J.split("=")[0];
            if (X && ["-e", "--regexp", "-f", "--file"].includes(X)) Z = !0;
            if (X && Q.has(X) && !J.includes("=")) Y++;
            continue
        }
        if (!Z) {
            Z = !0;
            continue
        }
        G.push(J)
    }
    return G.length > 0 ? G : B
}

