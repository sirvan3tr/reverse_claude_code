function UW(A, Q, B) {
    Q((G) => {
        let Z = G.tasks?.[A];
        if (!Z) return G;
        return {
            ...G,
            tasks: {
                ...G.tasks,
                [A]: B(Z)
            }
        }
    })
}

