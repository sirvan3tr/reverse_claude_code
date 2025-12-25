var HUQ = U((KUQ) => {
    Object.defineProperty(KUQ, "__esModule", {
        value: !0
    });
    KUQ.isStreamingPayload = void 0;
    var a06 = LA("stream"),
        o06 = (A) => A?.body instanceof a06.Readable || typeof ReadableStream < "u" && A?.body instanceof ReadableStream;
    KUQ.isStreamingPayload = o06
});
