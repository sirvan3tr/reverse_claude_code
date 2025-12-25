var Zl = U((WHQ) => {
    Object.defineProperty(WHQ, "__esModule", {
        value: !0
    });
    WHQ.isBlob = WHQ.isReadableStream = void 0;
    var Kg4 = (A) => typeof ReadableStream === "function" && (A?.constructor?.name === ReadableStream.name || A instanceof ReadableStream);
    WHQ.isReadableStream = Kg4;
    var Vg4 = (A) => {
        return typeof Blob === "function" && (A?.constructor?.name === Blob.name || A instanceof Blob)
    };
    WHQ.isBlob = Vg4
});
