function gm(A, Q) {
    Q((B) => ({
        ...B,
        tasks: {
            ...B.tasks,
            [A.id]: A
        }
    }))
}

