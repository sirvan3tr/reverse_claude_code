function idB(A, Q) {
    if (!A.issues.length && A.value === void 0) A.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: A.value,
        inst: Q
    });
    return A
}

