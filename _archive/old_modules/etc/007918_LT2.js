function LT2(A) {
    let Q = yy5.find((G) => G.matches(A));
    if (!Q) return null;
    let B = {
        ...Q.tip
    };
    if (A.code === "invalid_enum_value" && A.enumValues && !B.suggestion) B.suggestion = `Valid values: ${A.enumValues.map((G)=>`"${G}"`).join(", ")}`;
    if (!B.docLink && A.path) {
        let G = A.path.split(".")[0];
        if (G) B.docLink = vy5[G]
    }
    return B
}
