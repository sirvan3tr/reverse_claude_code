class PFB {
    constructor(A, Q) {
        this.path = A, this._removeWatcher = Q, this.items = new Set
    }
    add(A) {
        let {
            items: Q
        } = this;
        if (!Q) return;
        if (A !== jFB && A !== D23) Q.add(A)
    }
    async remove(A) {
        let {
            items: Q
        } = this;
        if (!Q) return;
        if (Q.delete(A), Q.size > 0) return;
        let B = this.path;
        try {
            await K23(B)
        } catch (G) {
            if (this._removeWatcher) this._removeWatcher(l3.dirname(B), l3.basename(B))
        }
    }
    has(A) {
        let {
            items: Q
        } = this;
        if (!Q) return;
        return Q.has(A)
    }
    getChildren() {
        let {
            items: A
        } = this;
        if (!A) return [];
        return [...A.values()]
    }
    dispose() {
        this.items.clear(), this.path = "", this._removeWatcher = zA1, this.items = N23, Object.freeze(this)
    }
}
