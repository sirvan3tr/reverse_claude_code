function TX5(A) {
    return (A.headers?.["retry-after"] || A.headers?.get?.("retry-after")) ?? null
}

