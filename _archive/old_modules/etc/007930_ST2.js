function ST2(A, Q) {
    let B = {
        type: "integer",
        format: "int64"
    };
    if (!A.checks) return B;
    for (let G of A.checks) switch (G.kind) {
        case "min":
            if (Q.target === "jsonSchema7")
                if (G.inclusive) y5(B, "minimum", G.value, G.message, Q);
                else y5(B, "exclusiveMinimum", G.value, G.message, Q);
            else {
                if (!G.inclusive) B.exclusiveMinimum = !0;
                y5(B, "minimum", G.value, G.message, Q)
            }
            break;
        case "max":
            if (Q.target === "jsonSchema7")
                if (G.inclusive) y5(B, "maximum", G.value, G.message, Q);
                else y5(B, "exclusiveMaximum", G.value, G.message, Q);
            else {
                if (!G.inclusive) B.exclusiveMaximum = !0;
                y5(B, "maximum", G.value, G.message, Q)
            }
            break;
        case "multipleOf":
            y5(B, "multipleOf", G.value, G.message, Q);
            break
    }
    return B
}
