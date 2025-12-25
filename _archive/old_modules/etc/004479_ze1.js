function ze1(A, Q) {
    let B, {
        abortSignal: G,
        abortErrorMsg: Z
    } = Q !== null && Q !== void 0 ? Q : {};
    return DyB((Y) => {
        B = setTimeout(Y, A)
    }, {
        cleanupBeforeAbort: () => clearTimeout(B),
        abortSignal: G,
        abortErrorMsg: Z !== null && Z !== void 0 ? Z : YU3
    })
}
