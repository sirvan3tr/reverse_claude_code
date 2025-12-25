class Kc2 {
    constructor(A) {
        this._keys = [], this._keyMap = {};
        let Q = 0;
        A.forEach((B) => {
            let G = Vc2(B);
            this._keys.push(G), this._keyMap[G.id] = G, Q += G.weight
        }), this._keys.forEach((B) => {
            B.weight /= Q
        })
    }
    get(A) {
        return this._keyMap[A]
    }
    keys() {
        return this._keys
    }
    toJSON() {
        return JSON.stringify(this._keys)
    }
}

