class G00 {
    constructor(A, Q) {
        this.client = A, this.partitionManager = Q
    }
    async beforeCacheAccess(A) {
        let Q = await this.partitionManager.getKey(),
            B = await this.client.get(Q);
        A.tokenCache.deserialize(B)
    }
    async afterCacheAccess(A) {
        if (A.cacheHasChanged) {
            let Q = A.tokenCache.getKVStore(),
                B = Object.values(Q).filter((Z) => MK.isAccountEntity(Z)),
                G;
            if (B.length > 0) {
                let Z = B[0];
                G = await this.partitionManager.extractKey(Z)
            } else G = await this.partitionManager.getKey();
            await this.client.set(G, A.tokenCache.serialize())
        }
    }
}
