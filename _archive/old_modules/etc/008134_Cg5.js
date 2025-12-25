async function Cg5(A) {
    let Q = await kV(),
        B = [...A, ...Object.values(Q)];
    if (B.length < 1) return 0;
    return (await Promise.all(B.filter((Z) => Z.length > 0).map((Z) => RyA([{
        role: "user",
        content: Z
    }], [])))).reduce((Z, Y) => Z + (Y || 0), 0)
}
