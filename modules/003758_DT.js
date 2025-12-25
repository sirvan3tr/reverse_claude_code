class DT {
    constructor(A, Q, B, G) {
        this._cachedPath = [], this.parent = A, this.data = Q, this._path = B, this._key = G
    }
    get path() {
        if (!this._cachedPath.length)
            if (Array.isArray(this._key)) this._cachedPath.push(...this._path, ...this._key);
            else this._cachedPath.push(...this._path, this._key);
        return this._cachedPath
    }
}

