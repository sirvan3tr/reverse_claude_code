class kW1 {
    constructor({
        getFn: A = P6.getFn,
        fieldNormWeight: Q = P6.fieldNormWeight
    } = {}) {
        this.norm = uo5(Q, 3), this.getFn = A, this.isCreated = !1, this.setIndexRecords()
    }
    setSources(A = []) {
        this.docs = A
    }
    setIndexRecords(A = []) {
        this.records = A
    }
    setKeys(A = []) {
        this.keys = A, this._keysMap = {}, A.forEach((Q, B) => {
            this._keysMap[Q.id] = B
        })
    }
    create() {
        if (this.isCreated || !this.docs.length) return;
        if (this.isCreated = !0, Pb(this.docs[0])) this.docs.forEach((A, Q) => {
            this._addString(A, Q)
        });
        else this.docs.forEach((A, Q) => {
            this._addObject(A, Q)
        });
        this.norm.clear()
    }
    add(A) {
        let Q = this.size();
        if (Pb(A)) this._addString(A, Q);
        else this._addObject(A, Q)
    }
    removeAt(A) {
        this.records.splice(A, 1);
        for (let Q = A, B = this.size(); Q < B; Q += 1) this.records[Q].i -= 1
    }
    getValueForItemAtKeyId(A, Q) {
        return A[this._keysMap[Q]]
    }
    size() {
        return this.records.length
    }
    _addString(A, Q) {
        if (!vL(A) || G$0(A)) return;
        let B = {
            v: A,
            i: Q,
            n: this.norm.get(A)
        };
        this.records.push(B)
    }
    _addObject(A, Q) {
        let B = {
            i: Q,
            $: {}
        };
        this.keys.forEach((G, Z) => {
            let Y = G.getFn ? G.getFn(A) : this.getFn(A, G.path);
            if (!vL(Y)) return;
            if (_d(Y)) {
                let J = [],
                    X = [{
                        nestedArrIndex: -1,
                        value: Y
                    }];
                while (X.length) {
                    let {
                        nestedArrIndex: I,
                        value: W
                    } = X.pop();
                    if (!vL(W)) continue;
                    if (Pb(W) && !G$0(W)) {
                        let K = {
                            v: W,
                            i: I,
                            n: this.norm.get(W)
                        };
                        J.push(K)
                    } else if (_d(W)) W.forEach((K, V) => {
                        X.push({
                            nestedArrIndex: V,
                            value: K
                        })
                    })
                }
                B.$[Z] = J
            } else if (Pb(Y) && !G$0(Y)) {
                let J = {
                    v: Y,
                    n: this.norm.get(Y)
                };
                B.$[Z] = J
            }
        }), this.records.push(B)
    }
    toJSON() {
        return {
            keys: this.keys,
            records: this.records
        }
    }
}

