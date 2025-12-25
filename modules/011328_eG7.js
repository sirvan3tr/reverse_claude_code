function eG7(A) {
    return async (Q, B) => {
        if (Q.name === j3 && typeof B === "object" && B !== null && "file_path" in B) {
            if (B.file_path === A) return {
                behavior: "allow",
                updatedInput: B
            }
        }
        return {
            behavior: "deny",
            message: `only ${j3} on ${A} is allowed`,
            decisionReason: {
                type: "other",
                reason: `only ${j3} on ${A} is allowed`
            }
        }
    }
}

