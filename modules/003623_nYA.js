function nYA(A) {
    if (!A) return [];
    return A.flatMap((Q) => {
        switch (Q.type) {
            case "addRules":
                return Q.rules;
            default:
                return []
        }
    })
}

