var nMB = U((wK3) => {
    var zr1 = Er1();
    wK3.implementation = class {
        constructor(Q, B, {
            doNotStripQMark: G = !1
        }) {
            let Z = B[0];
            if (this._list = [], this._url = null, !G && typeof Z === "string" && Z[0] === "?") Z = Z.slice(1);
            if (Array.isArray(Z))
                for (let Y of Z) {
                    if (Y.length !== 2) throw TypeError("Failed to construct 'URLSearchParams': parameter 1 sequence's element does not contain exactly two elements.");
                    this._list.push([Y[0], Y[1]])
                } else if (typeof Z === "object" && Object.getPrototypeOf(Z) === null)
                    for (let Y of Object.keys(Z)) {
                        let J = Z[Y];
                        this._list.push([Y, J])
                    } else this._list = zr1.parseUrlencodedString(Z)
        }
        _updateSteps() {
            if (this._url !== null) {
                let Q = zr1.serializeUrlencoded(this._list);
                if (Q === "") Q = null;
                this._url._url.query = Q
            }
        }
        get size() {
            return this._list.length
        }
        append(Q, B) {
            this._list.push([Q, B]), this._updateSteps()
        }
        delete(Q, B) {
            let G = 0;
            while (G < this._list.length)
                if (this._list[G][0] === Q && (B === void 0 || this._list[G][1] === B)) this._list.splice(G, 1);
                else G++;
            this._updateSteps()
        }
        get(Q) {
            for (let B of this._list)
                if (B[0] === Q) return B[1];
            return null
        }
        getAll(Q) {
            let B = [];
            for (let G of this._list)
                if (G[0] === Q) B.push(G[1]);
            return B
        }
        has(Q, B) {
            for (let G of this._list)
                if (G[0] === Q && (B === void 0 || G[1] === B)) return !0;
            return !1
        }
        set(Q, B) {
            let G = !1,
                Z = 0;
            while (Z < this._list.length)
                if (this._list[Z][0] === Q)
                    if (G) this._list.splice(Z, 1);
                    else G = !0, this._list[Z][1] = B, Z++;
            else Z++;
            if (!G) this._list.push([Q, B]);
            this._updateSteps()
        }
        sort() {
            this._list.sort((Q, B) => {
                if (Q[0] < B[0]) return -1;
                if (Q[0] > B[0]) return 1;
                return 0
            }), this._updateSteps()
        } [Symbol.iterator]() {
            return this._list[Symbol.iterator]()
        }
        toString() {
            return zr1.serializeUrlencoded(this._list)
        }
    }
});
