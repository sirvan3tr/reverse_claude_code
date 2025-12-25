function rgA(A = {}) {
    let {
        env: Q = process.env,
        platform: B = process.platform
    } = A;
    if (B !== "win32") return "PATH";
    return Object.keys(Q).reverse().find((G) => G.toUpperCase() === "PATH") || "Path"
}
