function r27(A, Q) {
    let B = A.message.content;
    if (!Array.isArray(B)) return A;
    if (!B.some((Z) => Z.type === "tool_result" && Array.isArray(Z.content) && Z.content.some((Y) => {
            if (!Ya(Y)) return !1;
            let J = Y.tool_name;
            return J && !Q.has(J)
        }))) return A;
    return {
        ...A,
        message: {
            ...A.message,
            content: B.map((Z) => {
                if (Z.type !== "tool_result" || !Array.isArray(Z.content)) return Z;
                let Y = Z.content.filter((J) => {
                    if (!Ya(J)) return !0;
                    let X = J.tool_name;
                    if (!X) return !0;
                    let I = Q.has(X);
                    if (!I) k(`Filtering out tool_reference for unavailable tool: ${X}`, {
                        level: "warn"
                    });
                    return I
                });
                if (Y.length === 0) return {
                    ...Z,
                    content: [{
                        type: "text",
                        text: "[Tool references removed - tools no longer available]"
                    }]
                };
                return {
                    ...Z,
                    content: Y
                }
            })
        }
    }
}

