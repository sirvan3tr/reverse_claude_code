async function H12(A, Q) {
    await OR().appendEntry({
        type: "summary",
        summary: Q,
        leafUuid: A
    })
}

