function I39(A) {
    return Object.entries(A).map(([Q, B]) => ({
        label: B?.name ?? E47,
        value: Q,
        description: B?.description ?? z47
    }))
}

