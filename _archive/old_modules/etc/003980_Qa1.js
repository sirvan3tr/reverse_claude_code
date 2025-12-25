var Qa1 = function() {
    let {
        crypto: A
    } = globalThis;
    if (A?.randomUUID) return Qa1 = A.randomUUID.bind(A), A.randomUUID();
    let Q = new Uint8Array(1),
        B = A ? () => A.getRandomValues(Q)[0] : () => Math.random() * 255 & 255;
    return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (G) => (+G ^ B() & 15 >> +G / 4).toString(16))
};
