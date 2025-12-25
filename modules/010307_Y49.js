function Y49(A) {
    let {
        searchCount: Q
    } = mB7(A.results), B = A.durationSeconds >= 1 ? `${Math.round(A.durationSeconds)}s` : `${Math.round(A.durationSeconds*1000)}ms`;
    return pb.default.createElement(T, {
        justifyContent: "space-between",
        width: "100%"
    }, pb.default.createElement(k0, {
        height: 1
    }, pb.default.createElement(C, null, "Did ", Q, " search", Q !== 1 ? "es" : "", " in ", B)))
}

