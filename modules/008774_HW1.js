function HW1(A, Q) {
    jA().writeFileSync(A, Q.join(`
`), {
        encoding: "utf8",
        flush: !0
    })
}

