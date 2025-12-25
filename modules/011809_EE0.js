function EE0(A) {
    let Q = kt(A);
    for (let B of Q)
        if (SK9(B)) return {
            safe: !1,
            message: `Claude requested permissions to write to ${A}, which contains a suspicious Windows path pattern that requires manual approval.`
        };
    for (let B of Q)
        if (XX7(B)) return {
            safe: !1,
            message: `Claude requested permissions to write to ${A}, but you haven't granted it yet.`
        };
    for (let B of Q)
        if (IX7(B));
    for (let B of Q)
        if (DX7(B)) return {
            safe: !1,
            message: `Claude requested permissions to edit ${A} which is a sensitive file.`
        };
    return {
        safe: !0
    }
}

