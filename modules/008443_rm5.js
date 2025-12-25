function rm5(A) {
    let Q = A.filter((K) => K.type === "addRules").flatMap((K) => K.rules || []),
        B = Q.filter((K) => K.toolName === "Read"),
        G = Q.filter((K) => K.toolName === "Bash"),
        Z = A.filter((K) => K.type === "addDirectories").flatMap((K) => K.directories || []),
        Y = B.map((K) => K.ruleContent?.replace("/**", "") || "").filter((K) => K),
        J = G.flatMap((K) => {
            if (!K.ruleContent) return [];
            let V = wE0(K.ruleContent) ?? K.ruleContent,
                {
                    commandWithoutRedirections: H,
                    redirections: D
                } = FS(V);
            return D.length > 0 ? H : V
        }),
        X = Z.length > 0,
        I = Y.length > 0,
        W = J.length > 0;
    if (I && !X && !W) {
        if (Y.length === 1) {
            let K = Y[0],
                V = K.split("/").pop() || K;
            return BY.default.createElement(C, null, "Yes, allow reading from ", BY.default.createElement(C, {
                bold: !0
            }, V), hr.sep, " from this project")
        }
        return BY.default.createElement(C, null, "Yes, allow reading from ", QvA(Y), " from this project")
    }
    if (X && !I && !W) {
        if (Z.length === 1) {
            let K = Z[0],
                V = K.split("/").pop() || K;
            return BY.default.createElement(C, null, "Yes, and always allow access to ", BY.default.createElement(C, {
                bold: !0
            }, V), hr.sep, " from this project")
        }
        return BY.default.createElement(C, null, "Yes, and always allow access to ", QvA(Z), " from this project")
    }
    if (W && !X && !I) return BY.default.createElement(C, null, "Yes, and don't ask again for ", jE0(J), " commands in", " ", BY.default.createElement(C, {
        bold: !0
    }, nQ()));
    if ((X || I) && !W) {
        let K = [...Z, ...Y];
        if (X && I) return BY.default.createElement(C, null, "Yes, and always allow access to ", QvA(K), " from this project")
    }
    if ((X || I) && W) {
        let K = [...Z, ...Y];
        if (K.length === 1 && J.length === 1) return BY.default.createElement(C, null, "Yes, and allow access to ", QvA(K), " and", " ", jE0(J), " commands");
        return BY.default.createElement(C, null, "Yes, and allow ", QvA(K), " access and", " ", jE0(J), " commands")
    }
    return null
}

