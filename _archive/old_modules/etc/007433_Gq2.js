var Gq2 = U((Qq2) => {
    Object.defineProperty(Qq2, "__esModule", {
        value: !0
    });
    Qq2.PriorityQueue = void 0;
    var uVA = 0,
        HK0 = (A) => Math.floor(A / 2),
        XY1 = (A) => A * 2 + 1,
        OxA = (A) => A * 2 + 2;
    class Aq2 {
        constructor(A = (Q, B) => Q > B) {
            this.comparator = A, this.heap = []
        }
        size() {
            return this.heap.length
        }
        isEmpty() {
            return this.size() == 0
        }
        peek() {
            return this.heap[uVA]
        }
        push(...A) {
            return A.forEach((Q) => {
                this.heap.push(Q), this.siftUp()
            }), this.size()
        }
        pop() {
            let A = this.peek(),
                Q = this.size() - 1;
            if (Q > uVA) this.swap(uVA, Q);
            return this.heap.pop(), this.siftDown(), A
        }
        replace(A) {
            let Q = this.peek();
            return this.heap[uVA] = A, this.siftDown(), Q
        }
        greater(A, Q) {
            return this.comparator(this.heap[A], this.heap[Q])
        }
        swap(A, Q) {
            [this.heap[A], this.heap[Q]] = [this.heap[Q], this.heap[A]]
        }
        siftUp() {
            let A = this.size() - 1;
            while (A > uVA && this.greater(A, HK0(A))) this.swap(A, HK0(A)), A = HK0(A)
        }
        siftDown() {
            let A = uVA;
            while (XY1(A) < this.size() && this.greater(XY1(A), A) || OxA(A) < this.size() && this.greater(OxA(A), A)) {
                let Q = OxA(A) < this.size() && this.greater(OxA(A), XY1(A)) ? OxA(A) : XY1(A);
                this.swap(A, Q), A = Q
            }
        }
    }
    Qq2.PriorityQueue = Aq2
});
