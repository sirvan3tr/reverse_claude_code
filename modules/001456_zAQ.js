async function zAQ(A, Q, B) {
    if (A = {
            ...A
        }, A.encryptedFeatures) {
        try {
            A.features = JSON.parse(await Xe(A.encryptedFeatures, Q, B))
        } catch (G) {
            console.error(G)
        }
        delete A.encryptedFeatures
    }
    if (A.encryptedExperiments) {
        try {
            A.experiments = JSON.parse(await Xe(A.encryptedExperiments, Q, B))
        } catch (G) {
            console.error(G)
        }
        delete A.encryptedExperiments
    }
    if (A.encryptedSavedGroups) {
        try {
            A.savedGroups = JSON.parse(await Xe(A.encryptedSavedGroups, Q, B))
        } catch (G) {
            console.error(G)
        }
        delete A.encryptedSavedGroups
    }
    return A
}

