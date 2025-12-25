class Wq {
    constructor(A, Q = {}, B) {
        this.options = {
            ...P6,
            ...Q
        }, this.options.useExtendedSearch, this._keyStore = new Kc2(this.options.keys), this.setCollection(A, B)
    }
    setCollection(A, Q) {
        if (this._docs = A, Q && !(Q instanceof kW1)) throw Error(To5);
        this._myIndex = Q || Hc2(this.options.keys, this._docs, {
            getFn: this.options.getFn,
            fieldNormWeight: this.options.fieldNormWeight
        })
    }
    add(A) {
        if (!vL(A)) return;
        this._docs.push(A), this._myIndex.add(A)
    }
    remove(A = () => !1) {
        let Q = [];
        for (let B = 0, G = this._docs.length; B < G; B += 1) {
            let Z = this._docs[B];
            if (A(Z, B)) this.removeAt(B), B -= 1, G -= 1, Q.push(Z)
        }
        return Q
    }
    removeAt(A) {
        this._docs.splice(A, 1), this._myIndex.removeAt(A)
    }
    getIndex() {
        return this._myIndex
    }
    search(A, {
        limit: Q = -1
    } = {}) {
        let {
            includeMatches: B,
            includeScore: G,
            shouldSort: Z,
            sortFn: Y,
            ignoreFieldNorm: J
        } = this.options, X = Pb(A) ? Pb(this._docs[0]) ? this._searchStringList(A) : this._searchObjectList(A) : this._searchLogical(A);
        if (to5(X, {
                ignoreFieldNorm: J
            }), Z) X.sort(Y);
        if (Xc2(Q) && Q > -1) X = X.slice(0, Q);
        return Qr5(X, this._docs, {
            includeMatches: B,
            includeScore: G
        })
    }
    _searchStringList(A) {
        let Q = X$0(A, this.options),
            {
                records: B
            } = this._myIndex,
            G = [];
        return B.forEach(({
            v: Z,
            i: Y,
            n: J
        }) => {
            if (!vL(Z)) return;
            let {
                isMatch: X,
                score: I,
                indices: W
            } = Q.searchIn(Z);
            if (X) G.push({
                item: Z,
                idx: Y,
                matches: [{
                    score: I,
                    value: Z,
                    norm: J,
                    indices: W
                }]
            })
        }), G
    }
    _searchLogical(A) {
        let Q = wc2(A, this.options),
            B = (J, X, I) => {
                if (!J.children) {
                    let {
                        keyId: K,
                        searcher: V
                    } = J, H = this._findMatches({
                        key: this._keyStore.get(K),
                        value: this._myIndex.getValueForItemAtKeyId(X, K),
                        searcher: V
                    });
                    if (H && H.length) return [{
                        idx: I,
                        item: X,
                        matches: H
                    }];
                    return []
                }
                let W = [];
                for (let K = 0, V = J.children.length; K < V; K += 1) {
                    let H = J.children[K],
                        D = B(H, X, I);
                    if (D.length) W.push(...D);
                    else if (J.operator === vW1.AND) return []
                }
                return W
            },
            G = this._myIndex.records,
            Z = {},
            Y = [];
        return G.forEach(({
            $: J,
            i: X
        }) => {
            if (vL(J)) {
                let I = B(Q, J, X);
                if (I.length) {
                    if (!Z[X]) Z[X] = {
                        idx: X,
                        item: J,
                        matches: []
                    }, Y.push(Z[X]);
                    I.forEach(({
                        matches: W
                    }) => {
                        Z[X].matches.push(...W)
                    })
                }
            }
        }), Y
    }
    _searchObjectList(A) {
        let Q = X$0(A, this.options),
            {
                keys: B,
                records: G
            } = this._myIndex,
            Z = [];
        return G.forEach(({
            $: Y,
            i: J
        }) => {
            if (!vL(Y)) return;
            let X = [];
            if (B.forEach((I, W) => {
                    X.push(...this._findMatches({
                        key: I,
                        value: Y[W],
                        searcher: Q
                    }))
                }), X.length) Z.push({
                idx: J,
                item: Y,
                matches: X
            })
        }), Z
    }
    _findMatches({
        key: A,
        value: Q,
        searcher: B
    }) {
        if (!vL(Q)) return [];
        let G = [];
        if (_d(Q)) Q.forEach(({
            v: Z,
            i: Y,
            n: J
        }) => {
            if (!vL(Z)) return;
            let {
                isMatch: X,
                score: I,
                indices: W
            } = B.searchIn(Z);
            if (X) G.push({
                score: I,
                key: A,
                value: Z,
                idx: Y,
                norm: J,
                indices: W
            })
        });
        else {
            let {
                v: Z,
                n: Y
            } = Q, {
                isMatch: J,
                score: X,
                indices: I
            } = B.searchIn(Z);
            if (J) G.push({
                score: X,
                key: A,
                value: Z,
                norm: Y,
                indices: I
            })
        }
        return G
    }
}
