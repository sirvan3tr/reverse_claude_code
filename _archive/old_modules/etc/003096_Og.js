var Og = U((AZG, YXB) => {
    var GXB = ["nodebuffer", "arraybuffer", "fragments"],
        ZXB = typeof Blob < "u";
    if (ZXB) GXB.push("blob");
    YXB.exports = {
        BINARY_TYPES: GXB,
        EMPTY_BUFFER: Buffer.alloc(0),
        GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
        hasBlob: ZXB,
        kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
        kListener: Symbol("kListener"),
        kStatusCode: Symbol("status-code"),
        kWebSocket: Symbol("websocket"),
        NOOP: () => {}
    }
});
