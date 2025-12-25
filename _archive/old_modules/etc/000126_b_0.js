var b_0 = O(() => {
    e2();
    v_0 = W0((A) => {
        if (!A || A.trim() === "") return null;
        let Q = A.split(",").map((Y) => Y.trim()).filter(Boolean);
        if (Q.length === 0) return null;
        let B = Q.some((Y) => Y.startsWith("!")),
            G = Q.some((Y) => !Y.startsWith("!"));
        if (B && G) return null;
        let Z = Q.map((Y) => Y.replace(/^!/, "").toLowerCase());
        return {
            include: B ? [] : Z,
            exclude: B ? Z : [],
            isExclusive: B
        }
    })
});
