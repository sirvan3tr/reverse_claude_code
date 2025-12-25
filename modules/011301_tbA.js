function tbA(A, Q, B) {
    if (A.includes("..")) B.push({
        path: Q,
        message: `Path contains ".." which could be a path traversal attempt: ${A}`
    })
}

