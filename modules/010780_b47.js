async function b47(A, Q) {
    let {
        code: B
    } = await g6("git", ["check-ignore", A], {
        preserveOutputOnError: !1,
        cwd: Q
    });
    return B === 0
}

