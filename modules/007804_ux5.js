function ux5(A) {
    let Q = /(^|\s)@"([^"]+)"/g,
        B = /(^|\s)@([^\s]+)\b/g,
        G = [],
        Z = [],
        Y;
    while ((Y = Q.exec(A)) !== null)
        if (Y[2]) G.push(Y[2]);
    return (A.match(B) || []).forEach((X) => {
        let I = X.slice(X.indexOf("@") + 1);
        if (!I.startsWith('"')) Z.push(I)
    }), [...new Set([...G, ...Z])]
}

