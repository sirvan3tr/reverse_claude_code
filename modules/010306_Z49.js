function Z49(A) {
    if (A.length === 0) return null;
    let Q = A[A.length - 1];
    if (!Q?.data) return null;
    let B = Q.data;
    switch (B.type) {
        case "query_update":
            return pb.default.createElement(k0, null, pb.default.createElement(C, {
                dimColor: !0
            }, "Searching: ", B.query));
        case "search_results_received":
            return pb.default.createElement(k0, null, pb.default.createElement(C, {
                dimColor: !0
            }, "Found ", B.resultCount, ' results for "', B.query, '"'));
        default:
            return null
    }
}

