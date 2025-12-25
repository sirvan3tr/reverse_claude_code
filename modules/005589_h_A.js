class h_A {
    constructor() {
        this._map = new WeakMap, this._idmap = new Map
    }
    add(A, ...Q) {
        let B = Q[0];
        if (this._map.set(A, B), B && typeof B === "object" && "id" in B) {
            if (this._idmap.has(B.id)) throw Error(`ID ${B.id} already exists in the registry`);
            this._idmap.set(B.id, A)
        }
        return this
    }
    remove(A) {
        return this._map.delete(A), this
    }
    get(A) {
        let Q = A._zod.parent;
        if (Q) {
            let B = {
                ...this.get(Q) ?? {}
            };
            return delete B.id, {
                ...B,
                ...this._map.get(A)
            }
        }
        return this._map.get(A)
    }
    has(A) {
        return this._map.has(A)
    }
}

