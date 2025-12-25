class Cl1 {
    viewportWidth;
    cursor;
    diff = [];
    constructor(A, Q) {
        this.viewportWidth = Q;
        this.cursor = {
            ...A
        }
    }
    txn(A) {
        let [Q, B] = A(this.cursor);
        for (let G of Q) this.diff.push(G);
        this.cursor = {
            x: this.cursor.x + B.dx,
            y: this.cursor.y + B.dy
        }
    }
}
