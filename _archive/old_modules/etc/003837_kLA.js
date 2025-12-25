var kLA = (A) => {
    if (A instanceof Error) return A;
    if (typeof A === "object" && A !== null) {
        try {
            if (Object.prototype.toString.call(A) === "[object Error]") {
                let Q = Error(A.message, A.cause ? {
                    cause: A.cause
                } : {});
                if (A.stack) Q.stack = A.stack;
                if (A.cause && !Q.cause) Q.cause = A.cause;
                if (A.name) Q.name = A.name;
                return Q
            }
        } catch {}
        try {
            return Error(JSON.stringify(A))
        } catch {}
    }
    return Error(A)
};
