function aZ9(A) {
    switch (A.resultType) {
        case "sessionNotFound":
            return `Session ${V1.bold(A.arg)} was not found.`;
        case "multipleMatches":
            return `Found ${A.count} sessions matching ${V1.bold(A.arg)}. Please use /resume to pick a specific session.`
    }
}

