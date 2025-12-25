function RZ9(A) {
    return A.map(([Q, B]) => {
        let G = `Version ${Q}:`,
            Z = B.map((Y) => `• ${Y}`).join(`
`);
        return `${G}
${Z}`
    }).join(`

`)
}
