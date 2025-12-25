function Kq0(A, Q, B, G) {
    A((Z) => ({
        ...Z,
        plugins: {
            ...Z.plugins,
            installationStatus: {
                ...Z.plugins.installationStatus,
                marketplaces: Z.plugins.installationStatus.marketplaces.map((Y) => Y.name === Q ? {
                    ...Y,
                    status: B,
                    error: G
                } : Y)
            }
        }
    }))
}

