async function UWB() {
    let A = etA.map(async (Z) => ({
            id: Z.id,
            categoryId: Z.categoryId,
            used: await Z.hasBeenUsed()
        })),
        Q = await Promise.all(A),
        B = $WB(),
        G = 0;
    for (let Z of Q)
        if (B[Z.categoryId].total++, Z.used) B[Z.categoryId].explored++, G++;
    return {
        explored: G,
        total: etA.length,
        byCategory: B
    }
}
