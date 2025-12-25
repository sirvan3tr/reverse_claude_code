var ky5 = (A, Q) => {
    let B = {
        type: "integer",
        format: "unix-time"
    };
    if (Q.target === "openApi3") return B;
    for (let G of A.checks) switch (G.kind) {
        case "min":
            y5(B, "minimum", G.value, G.message, Q);
            break;
        case "max":
            y5(B, "maximum", G.value, G.message, Q);
            break
    }
    return B
};
