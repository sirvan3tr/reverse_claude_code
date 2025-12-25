var UZ0 = U((H32) => {
    var K32;
    Object.defineProperty(H32, "__esModule", {
        value: !0
    });
    H32.LRUCache = H32.LinkedMap = H32.Touch = void 0;
    var Ez;
    (function(A) {
        A.None = 0, A.First = 1, A.AsOld = A.First, A.Last = 2, A.AsNew = A.Last
    })(Ez || (H32.Touch = Ez = {}));
    class $Z0 {
        constructor() {
            this[K32] = "LinkedMap", this._map = new Map, this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0
        }
        clear() {
            this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++
        }
        isEmpty() {
            return !this._head && !this._tail
        }
        get size() {
            return this._size
        }
        get first() {
            return this._head?.value
        }
        get last() {
            return this._tail?.value
        }
        has(A) {
            return this._map.has(A)
        }
        get(A, Q = Ez.None) {
            let B = this._map.get(A);
            if (!B) return;
            if (Q !== Ez.None) this.touch(B, Q);
            return B.value
        }
        set(A, Q, B = Ez.None) {
            let G = this._map.get(A);
            if (G) {
                if (G.value = Q, B !== Ez.None) this.touch(G, B)
            } else {
                switch (G = {
                        key: A,
                        value: Q,
                        next: void 0,
                        previous: void 0
                    }, B) {
                    case Ez.None:
                        this.addItemLast(G);
                        break;
                    case Ez.First:
                        this.addItemFirst(G);
                        break;
                    case Ez.Last:
                        this.addItemLast(G);
                        break;
                    default:
                        this.addItemLast(G);
                        break
                }
                this._map.set(A, G), this._size++
            }
            return this
        }
        delete(A) {
            return !!this.remove(A)
        }
        remove(A) {
            let Q = this._map.get(A);
            if (!Q) return;
            return this._map.delete(A), this.removeItem(Q), this._size--, Q.value
        }
        shift() {
            if (!this._head && !this._tail) return;
            if (!this._head || !this._tail) throw Error("Invalid list");
            let A = this._head;
            return this._map.delete(A.key), this.removeItem(A), this._size--, A.value
        }
        forEach(A, Q) {
            let B = this._state,
                G = this._head;
            while (G) {
                if (Q) A.bind(Q)(G.value, G.key, this);
                else A(G.value, G.key, this);
                if (this._state !== B) throw Error("LinkedMap got modified during iteration.");
                G = G.next
            }
        }
        keys() {
            let A = this._state,
                Q = this._head,
                B = {
                    [Symbol.iterator]: () => {
                        return B
                    },
                    next: () => {
                        if (this._state !== A) throw Error("LinkedMap got modified during iteration.");
                        if (Q) {
                            let G = {
                                value: Q.key,
                                done: !1
                            };
                            return Q = Q.next, G
                        } else return {
                            value: void 0,
                            done: !0
                        }
                    }
                };
            return B
        }
        values() {
            let A = this._state,
                Q = this._head,
                B = {
                    [Symbol.iterator]: () => {
                        return B
                    },
                    next: () => {
                        if (this._state !== A) throw Error("LinkedMap got modified during iteration.");
                        if (Q) {
                            let G = {
                                value: Q.value,
                                done: !1
                            };
                            return Q = Q.next, G
                        } else return {
                            value: void 0,
                            done: !0
                        }
                    }
                };
            return B
        }
        entries() {
            let A = this._state,
                Q = this._head,
                B = {
                    [Symbol.iterator]: () => {
                        return B
                    },
                    next: () => {
                        if (this._state !== A) throw Error("LinkedMap got modified during iteration.");
                        if (Q) {
                            let G = {
                                value: [Q.key, Q.value],
                                done: !1
                            };
                            return Q = Q.next, G
                        } else return {
                            value: void 0,
                            done: !0
                        }
                    }
                };
            return B
        } [(K32 = Symbol.toStringTag, Symbol.iterator)]() {
            return this.entries()
        }
        trimOld(A) {
            if (A >= this.size) return;
            if (A === 0) {
                this.clear();
                return
            }
            let Q = this._head,
                B = this.size;
            while (Q && B > A) this._map.delete(Q.key), Q = Q.next, B--;
            if (this._head = Q, this._size = B, Q) Q.previous = void 0;
            this._state++
        }
        addItemFirst(A) {
            if (!this._head && !this._tail) this._tail = A;
            else if (!this._head) throw Error("Invalid list");
            else A.next = this._head, this._head.previous = A;
            this._head = A, this._state++
        }
        addItemLast(A) {
            if (!this._head && !this._tail) this._head = A;
            else if (!this._tail) throw Error("Invalid list");
            else A.previous = this._tail, this._tail.next = A;
            this._tail = A, this._state++
        }
        removeItem(A) {
            if (A === this._head && A === this._tail) this._head = void 0, this._tail = void 0;
            else if (A === this._head) {
                if (!A.next) throw Error("Invalid list");
                A.next.previous = void 0, this._head = A.next
            } else if (A === this._tail) {
                if (!A.previous) throw Error("Invalid list");
                A.previous.next = void 0, this._tail = A.previous
            } else {
                let {
                    next: Q,
                    previous: B
                } = A;
                if (!Q || !B) throw Error("Invalid list");
                Q.previous = B, B.next = Q
            }
            A.next = void 0, A.previous = void 0, this._state++
        }
        touch(A, Q) {
            if (!this._head || !this._tail) throw Error("Invalid list");
            if (Q !== Ez.First && Q !== Ez.Last) return;
            if (Q === Ez.First) {
                if (A === this._head) return;
                let {
                    next: B,
                    previous: G
                } = A;
                if (A === this._tail) G.next = void 0, this._tail = G;
                else B.previous = G, G.next = B;
                A.previous = void 0, A.next = this._head, this._head.previous = A, this._head = A, this._state++
            } else if (Q === Ez.Last) {
                if (A === this._tail) return;
                let {
                    next: B,
                    previous: G
                } = A;
                if (A === this._head) B.previous = void 0, this._head = B;
                else B.previous = G, G.next = B;
                A.next = void 0, A.previous = this._tail, this._tail.next = A, this._tail = A, this._state++
            }
        }
        toJSON() {
            let A = [];
            return this.forEach((Q, B) => {
                A.push([B, Q])
            }), A
        }
        fromJSON(A) {
            this.clear();
            for (let [Q, B] of A) this.set(Q, B)
        }
    }
    H32.LinkedMap = $Z0;
    class V32 extends $Z0 {
        constructor(A, Q = 1) {
            super();
            this._limit = A, this._ratio = Math.min(Math.max(0, Q), 1)
        }
        get limit() {
            return this._limit
        }
        set limit(A) {
            this._limit = A, this.checkTrim()
        }
        get ratio() {
            return this._ratio
        }
        set ratio(A) {
            this._ratio = Math.min(Math.max(0, A), 1), this.checkTrim()
        }
        get(A, Q = Ez.AsNew) {
            return super.get(A, Q)
        }
        peek(A) {
            return super.get(A, Ez.None)
        }
        set(A, Q) {
            return super.set(A, Q, Ez.Last), this.checkTrim(), this
        }
        checkTrim() {
            if (this.size > this._limit) this.trimOld(Math.round(this._limit * this._ratio))
        }
    }
    H32.LRUCache = V32
});
