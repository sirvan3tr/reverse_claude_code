function ndB(A, Q, B) {
    if (WBA(A)) return A;
    return Q.out._zod.run({
        value: A.value,
        issues: A.issues
    }, B)
}

