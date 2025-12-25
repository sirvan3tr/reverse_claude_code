function s62(A) {
    if (b51(A).length === 0) try {
        t62(A, {
            recursive: !0,
            force: !0
        })
    } catch (Q) {
        k(`Failed to remove empty dir: ${A}: ${Q}`)
    }
}

