function a90(A, Q) {
    let B = LB(Q),
        G = B.truthy ?? ["true", "1", "yes", "on", "y", "enabled"],
        Z = B.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
    if (B.case !== "sensitive") G = G.map((F) => typeof F === "string" ? F.toLowerCase() : F), Z = Z.map((F) => typeof F === "string" ? F.toLowerCase() : F);
    let Y = new Set(G),
        J = new Set(Z),
        X = A.Pipe ?? k_A,
        I = A.Boolean ?? x_A,
        W = A.String ?? HBA,
        V = new(A.Transform ?? v_A)({
            type: "transform",
            transform: (F, E) => {
                let z = F;
                if (B.case !== "sensitive") z = z.toLowerCase();
                if (Y.has(z)) return !0;
                else if (J.has(z)) return !1;
                else return E.issues.push({
                    code: "invalid_value",
                    expected: "stringbool",
                    values: [...Y, ...J],
                    input: E.value,
                    inst: V
                }), {}
            },
            error: B.error
        }),
        H = new X({
            type: "pipe",
            in: new W({
                type: "string",
                error: B.error
            }),
            out: V,
            error: B.error
        });
    return new X({
        type: "pipe",
        in: H,
        out: new I({
            type: "boolean",
            error: B.error
        }),
        error: B.error
    })
}

