function X07(A, Q, B, G) {
    if (A !== "prompt") return;
    let Z = Q > 0,
        Y = Z ? LX1(B) : [],
        J = !G && !Z;
    return {
        level: J ? "none" : "high",
        disabled: J,
        triggers: Y.map((I) => ({
            start: I.start,
            end: I.end,
            text: B.slice(I.start, I.end)
        }))
    }
}

