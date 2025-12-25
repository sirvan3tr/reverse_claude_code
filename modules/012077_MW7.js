function MW7(A, Q) {
    return {
        messages: A.messages + Q.messages,
        errors: A.errors + Q.errors
    }
}

