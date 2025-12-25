var y72 = U((rXZ, x72) => {
    class PP {
        constructor(A) {
            this.length = 0, this.entries = [], this.treeAdapter = A, this.bookmark = null
        }
        _getNoahArkConditionCandidates(A) {
            let Q = [];
            if (this.length >= 3) {
                let B = this.treeAdapter.getAttrList(A).length,
                    G = this.treeAdapter.getTagName(A),
                    Z = this.treeAdapter.getNamespaceURI(A);
                for (let Y = this.length - 1; Y >= 0; Y--) {
                    let J = this.entries[Y];
                    if (J.type === PP.MARKER_ENTRY) break;
                    let X = J.element,
                        I = this.treeAdapter.getAttrList(X);
                    if (this.treeAdapter.getTagName(X) === G && this.treeAdapter.getNamespaceURI(X) === Z && I.length === B) Q.push({
                        idx: Y,
                        attrs: I
                    })
                }
            }
            return Q.length < 3 ? [] : Q
        }
        _ensureNoahArkCondition(A) {
            let Q = this._getNoahArkConditionCandidates(A),
                B = Q.length;
            if (B) {
                let G = this.treeAdapter.getAttrList(A),
                    Z = G.length,
                    Y = Object.create(null);
                for (let J = 0; J < Z; J++) {
                    let X = G[J];
                    Y[X.name] = X.value
                }
                for (let J = 0; J < Z; J++)
                    for (let X = 0; X < B; X++) {
                        let I = Q[X].attrs[J];
                        if (Y[I.name] !== I.value) Q.splice(X, 1), B--;
                        if (Q.length < 3) return
                    }
                for (let J = B - 1; J >= 2; J--) this.entries.splice(Q[J].idx, 1), this.length--
            }
        }
        insertMarker() {
            this.entries.push({
                type: PP.MARKER_ENTRY
            }), this.length++
        }
        pushElement(A, Q) {
            this._ensureNoahArkCondition(A), this.entries.push({
                type: PP.ELEMENT_ENTRY,
                element: A,
                token: Q
            }), this.length++
        }
        insertElementAfterBookmark(A, Q) {
            let B = this.length - 1;
            for (; B >= 0; B--)
                if (this.entries[B] === this.bookmark) break;
            this.entries.splice(B + 1, 0, {
                type: PP.ELEMENT_ENTRY,
                element: A,
                token: Q
            }), this.length++
        }
        removeEntry(A) {
            for (let Q = this.length - 1; Q >= 0; Q--)
                if (this.entries[Q] === A) {
                    this.entries.splice(Q, 1), this.length--;
                    break
                }
        }
        clearToLastMarker() {
            while (this.length) {
                let A = this.entries.pop();
                if (this.length--, A.type === PP.MARKER_ENTRY) break
            }
        }
        getElementEntryInScopeWithTagName(A) {
            for (let Q = this.length - 1; Q >= 0; Q--) {
                let B = this.entries[Q];
                if (B.type === PP.MARKER_ENTRY) return null;
                if (this.treeAdapter.getTagName(B.element) === A) return B
            }
            return null
        }
        getElementEntry(A) {
            for (let Q = this.length - 1; Q >= 0; Q--) {
                let B = this.entries[Q];
                if (B.type === PP.ELEMENT_ENTRY && B.element === A) return B
            }
            return null
        }
    }
    PP.MARKER_ENTRY = "MARKER_ENTRY";
    PP.ELEMENT_ENTRY = "ELEMENT_ENTRY";
    x72.exports = PP
});
