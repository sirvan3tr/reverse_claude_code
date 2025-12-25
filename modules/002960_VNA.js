class VNA {
    capacity;
    buffer;
    head = 0;
    size = 0;
    constructor(A) {
        this.capacity = A;
        this.buffer = Array(A)
    }
    add(A) {
        if (this.buffer[this.head] = A, this.head = (this.head + 1) % this.capacity, this.size < this.capacity) this.size++
    }
    addAll(A) {
        for (let Q of A) this.add(Q)
    }
    getRecent(A) {
        let Q = [],
            B = this.size < this.capacity ? 0 : this.head,
            G = Math.min(A, this.size);
        for (let Z = 0; Z < G; Z++) {
            let Y = (B + this.size - G + Z) % this.capacity;
            Q.push(this.buffer[Y])
        }
        return Q
    }
    toArray() {
        if (this.size === 0) return [];
        let A = [],
            Q = this.size < this.capacity ? 0 : this.head;
        for (let B = 0; B < this.size; B++) {
            let G = (Q + B) % this.capacity;
            A.push(this.buffer[G])
        }
        return A
    }
    clear() {
        this.head = 0, this.size = 0
    }
    length() {
        return this.size
    }
}

