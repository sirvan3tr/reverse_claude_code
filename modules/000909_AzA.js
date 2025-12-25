var AzA = async (A, {
    init: Q,
    convertChunk: B,
    getSize: G,
    truncateChunk: Z,
    addChunk: Y,
    getFinalChunk: J,
    finalize: X
}, {
    maxBuffer: I = Number.POSITIVE_INFINITY
} = {}) => {
    if (!_p9(A)) throw Error("The first argument must be a Readable, a ReadableStream, or an async iterable.");
    let W = Q();
    W.length = 0;
    try {
        for await (let K of A) {
            let V = jp9(K),
                H = B[V](K, W);
            Td0({
                convertedChunk: H,
                state: W,
                getSize: G,
                truncateChunk: Z,
                addChunk: Y,
                maxBuffer: I
            })
        }
        return Rp9({
            state: W,
            convertChunk: B,
            getSize: G,
            truncateChunk: Z,
            addChunk: Y,
            getFinalChunk: J,
            maxBuffer: I
        }), X(W)
    } catch (K) {
        throw K.bufferedData = X(W), K
    }
}, Rp9 = ({
    state: A,
    getSize: Q,
    truncateChunk: B,
    addChunk: G,
    getFinalChunk: Z,
    maxBuffer: Y
}) => {
    let J = Z(A);
    if (J !== void 0) Td0({
        convertedChunk: J,
        state: A,
        getSize: Q,
        truncateChunk: B,
        addChunk: G,
        maxBuffer: Y
    })
}, Td0 = ({
    convertedChunk: A,
    state: Q,
    getSize: B,
    truncateChunk: G,
    addChunk: Z,
    maxBuffer: Y
}) => {
    let J = B(A),
        X = Q.length + J;
    if (X <= Y) {
        _d0(A, Q, Z, X);
        return
    }
    let I = G(A, Y - Q.length);
    if (I !== void 0) _d0(I, Q, Z, Y);
    throw new N$1
}, _d0 = (A, Q, B, G) => {
    Q.contents = B(A, Q, G), Q.length = G
}, _p9 = (A) => typeof A === "object" && A !== null && typeof A[Symbol.asyncIterator] === "function", jp9 = (A) => {
    let Q = typeof A;
    if (Q === "string") return "string";
    if (Q !== "object" || A === null) return "others";
    if (globalThis.Buffer?.isBuffer(A)) return "buffer";
    let B = jd0.call(A);
    if (B === "[object ArrayBuffer]") return "arrayBuffer";
    if (B === "[object DataView]") return "dataView";
    if (Number.isInteger(A.byteLength) && Number.isInteger(A.byteOffset) && jd0.call(A.buffer) === "[object ArrayBuffer]") return "typedArray";
    return "others"
}, jd0, N$1;
