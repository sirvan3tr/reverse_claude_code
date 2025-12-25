var eA1, Tn1 = (A, Q, B) => {
        if (!A) return;
        if (MzB(eA1, A)) return A;
        uH(B).warn(`${Q} was set to ${JSON.stringify(A)}, expected one of ${JSON.stringify(Object.keys(eA1))}`);
        return
    },
    V63, _zB, ug = (A) => {
        if (A.options) A.options = {
            ...A.options
        }, delete A.options.headers;
        if (A.headers) A.headers = Object.fromEntries((A.headers instanceof Headers ? [...A.headers] : Object.entries(A.headers)).map(([Q, B]) => [Q, Q.toLowerCase() === "x-api-key" || Q.toLowerCase() === "authorization" || Q.toLowerCase() === "cookie" || Q.toLowerCase() === "set-cookie" ? "***" : B]));
        if ("retryOfRequestLogID" in A) {
            if (A.retryOfRequestLogID) A.retryOf = A.retryOfRequestLogID;
            delete A.retryOfRequestLogID
        }
        return A
    };
