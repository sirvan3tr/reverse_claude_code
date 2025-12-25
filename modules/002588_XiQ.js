function XiQ(A, Q = {}) {
    let {
        envContext: B,
        processMetrics: G,
        ...Z
    } = A;
    return {
        ...Q,
        ...Z,
        env: B,
        ...G && {
            process: G
        },
        surface: pD8
    }
}

