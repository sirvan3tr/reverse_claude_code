function sJB(A, Q, B, G) {
    let Z = [],
        Y = {
            state: Q,
            buffer: ""
        },
        J = B + A,
        X = 0,
        I = 0,
        W = 0,
        K = () => {
            if (X > I) {
                let H = J.slice(I, X);
                if (H) Z.push({
                    type: "text",
                    value: H
                })
            }
            I = X
        },
        V = (H) => {
            if (H) Z.push({
                type: "sequence",
                value: H
            });
            Y.state = "ground", I = X
        };
    while (X < J.length) {
        let H = J.charCodeAt(X);
        switch (Y.state) {
            case "ground":
                if (H === Yv.ESC) K(), W = X, Y.state = "escape", X++;
                else X++;
                break;
            case "escape":
                if (H === AT.CSI) Y.state = "csi", X++;
                else if (H === AT.OSC) Y.state = "osc", X++;
                else if (H === AT.DCS) Y.state = "dcs", X++;
                else if (H === AT.APC) Y.state = "apc", X++;
                else if (H === 79) Y.state = "ss3", X++;
                else if (ztA(H)) Y.state = "escapeIntermediate", X++;
                else if (qc1(H)) X++, V(J.slice(W, X));
                else if (H === Yv.ESC) V(J.slice(W, X)), W = X, Y.state = "escape", X++;
                else Y.state = "ground", I = W;
                break;
            case "escapeIntermediate":
                if (ztA(H)) X++;
                else if (qc1(H)) X++, V(J.slice(W, X));
                else Y.state = "ground", I = W;
                break;
            case "csi":
                if (pJB(H)) X++, V(J.slice(W, X));
                else if (dJB(H) || ztA(H)) X++;
                else Y.state = "ground", I = W;
                break;
            case "ss3":
                if (H >= 64 && H <= 126) X++, V(J.slice(W, X));
                else Y.state = "ground", I = W;
                break;
            case "osc":
                if (H === Yv.BEL) X++, V(J.slice(W, X));
                else if (H === Yv.ESC && X + 1 < J.length && J.charCodeAt(X + 1) === AT.ST) X += 2, V(J.slice(W, X));
                else X++;
                break;
            case "dcs":
            case "apc":
                if (H === Yv.BEL) X++, V(J.slice(W, X));
                else if (H === Yv.ESC && X + 1 < J.length && J.charCodeAt(X + 1) === AT.ST) X += 2, V(J.slice(W, X));
                else X++;
                break
        }
    }
    if (Y.state === "ground") K();
    else if (G) {
        let H = J.slice(W);
        if (H) Z.push({
            type: "sequence",
            value: H
        });
        Y.state = "ground"
    } else Y.buffer = J.slice(W);
    return {
        tokens: Z,
        state: Y
    }
}
