class IR {
    constructor(A, Q) {
        this.cache = A, this.hasChanged = Q
    }
    get cacheHasChanged() {
        return this.hasChanged
    }
    get tokenCache() {
        return this.cache
    }
}
