function Vq0(A, Q, B, G) {
    A((Z) => ({
        ...Z,
        plugins: {
            ...Z.plugins,
            installationStatus: {
                ...Z.plugins.installationStatus,
                plugins: Z.plugins.installationStatus.plugins.map((Y) => Y.id === Q ? {
                    ...Y,
                    status: B,
                    error: G
                } : Y)
            }
        }
    }))
}
