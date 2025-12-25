function gX9(A) {
    return A.errors.map((Q) => ({
        path: Q.path.join(".") || "root",
        message: Q.message,
        code: Q.code
    }))
}

