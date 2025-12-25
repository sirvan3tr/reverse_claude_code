function Pc(A, Q, B, G, Z, Y, J) {
    let X = {
        value: B,
        on: !!B,
        off: !B,
        source: G,
        ruleId: Z || ""
    };
    if (Y) X.experiment = Y;
    if (J) X.experimentResult = J;
    if (G !== "override") wA4(A, Q, X);
    return X
}

