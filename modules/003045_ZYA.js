function ZYA(A, Q, B) {
    return String(A).normalize().replaceAll(`\r
`, `
`).split(`
`).map((G) => lo8(G, Q, B)).join(`
`)
}
