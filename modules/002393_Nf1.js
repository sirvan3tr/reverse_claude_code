var Nf1 = U((DAG, khQ) => {
    var {
        Blob: ZG8,
        File: YG8
    } = LA("node:buffer"), {
        kState: sh
    } = fl(), {
        webidl: xy
    } = BF();
    class yy {
        constructor(A, Q, B = {}) {
            let G = Q,
                Z = B.type,
                Y = B.lastModified ?? Date.now();
            this[sh] = {
                blobLike: A,
                name: G,
                type: Z,
                lastModified: Y
            }
        }
        stream(...A) {
            return xy.brandCheck(this, yy), this[sh].blobLike.stream(...A)
        }
        arrayBuffer(...A) {
            return xy.brandCheck(this, yy), this[sh].blobLike.arrayBuffer(...A)
        }
        slice(...A) {
            return xy.brandCheck(this, yy), this[sh].blobLike.slice(...A)
        }
        text(...A) {
            return xy.brandCheck(this, yy), this[sh].blobLike.text(...A)
        }
        get size() {
            return xy.brandCheck(this, yy), this[sh].blobLike.size
        }
        get type() {
            return xy.brandCheck(this, yy), this[sh].blobLike.type
        }
        get name() {
            return xy.brandCheck(this, yy), this[sh].name
        }
        get lastModified() {
            return xy.brandCheck(this, yy), this[sh].lastModified
        }
        get[Symbol.toStringTag]() {
            return "File"
        }
    }
    xy.converters.Blob = xy.interfaceConverter(ZG8);

    function JG8(A) {
        return A instanceof YG8 || A && (typeof A.stream === "function" || typeof A.arrayBuffer === "function") && A[Symbol.toStringTag] === "File"
    }
    khQ.exports = {
        FileLike: yy,
        isFileLike: JG8
    }
});
