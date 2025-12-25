function To2({
    content: A,
    verbose: Q
}) {
    let B = Q9(A, "bash-stdout") ?? "",
        G = Q9(A, "bash-stderr") ?? "";
    return RU0.createElement(w4A, {
        content: {
            stdout: B,
            stderr: G
        },
        verbose: !!Q
    })
}
