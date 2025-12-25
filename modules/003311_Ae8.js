function Ae8(A) {
    if (A === "") return [{
        value: 0,
        subparams: [],
        colon: !1
    }];
    let Q = [],
        B = {
            value: null,
            subparams: [],
            colon: !1
        },
        G = "",
        Z = !1;
    for (let Y = 0; Y <= A.length; Y++) {
        let J = A[Y];
        if (J === ";" || J === void 0) {
            let X = G === "" ? null : parseInt(G, 10);
            if (Z) {
                if (X !== null) B.subparams.push(X)
            } else B.value = X;
            Q.push(B), B = {
                value: null,
                subparams: [],
                colon: !1
            }, G = "", Z = !1
        } else if (J === ":") {
            let X = G === "" ? null : parseInt(G, 10);
            if (!Z) B.value = X, B.colon = !0, Z = !0;
            else if (X !== null) B.subparams.push(X);
            G = ""
        } else if (J >= "0" && J <= "9") G += J
    }
    return Q
}

