class c5A {
    heap;
    length;
    static #A = !1;
    static create(A) {
        let Q = bXQ(A);
        if (!Q) return [];
        c5A.#A = !0;
        let B = new c5A(A, Q);
        return c5A.#A = !1, B
    }
    constructor(A, Q) {
        if (!c5A.#A) throw TypeError("instantiate Stack using Stack.create(n)");
        this.heap = new Q(A), this.length = 0
    }
    push(A) {
        this.heap[this.length++] = A
    }
    pop() {
        return this.heap[--this.length]
    }
}
