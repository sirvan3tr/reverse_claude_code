async function YuA(A, Q) {
    if (!("Buffer" in globalThis)) throw Error("getStreamAsBuffer() is only supported in Node.js");
    try {
        return bd0(await R$1(A, Q))
    } catch (B) {
        if (B.bufferedData !== void 0) B.bufferedData = bd0(B.bufferedData);
        throw B
    }
}
