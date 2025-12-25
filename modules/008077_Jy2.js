var Jy2 = U((rvZ, Yy2) => {
    var Zy2 = Gy2();
    Yy2.exports = kh5;

    function kh5(A) {
        let Q, B, G, Z;
        if (A = Array.prototype.slice.call(A), typeof A[A.length - 1] === "function") Z = A.pop();
        if (typeof A[0] === "string")
            if (Q = A[0], typeof A[2] === "object") B = A[1], G = A[2];
            else B = void 0, G = A[1];
        else Q = "", B = A[0], G = A[1];
        if (!(G instanceof Zy2)) G = new Zy2(G);
        return {
            path: Q,
            schema: B,
            options: G,
            callback: Z
        }
    }
});
