var Y1A = U((U1G, CcQ) => {
    var WV8 = {
            enumerable: !0,
            writable: !1,
            configurable: !1
        },
        KV8 = {
            CONNECTING: 0,
            OPEN: 1,
            CLOSING: 2,
            CLOSED: 3
        },
        VV8 = {
            NOT_SENT: 0,
            PROCESSING: 1,
            SENT: 2
        },
        HV8 = {
            CONTINUATION: 0,
            TEXT: 1,
            BINARY: 2,
            CLOSE: 8,
            PING: 9,
            PONG: 10
        },
        DV8 = {
            INFO: 0,
            PAYLOADLENGTH_16: 2,
            PAYLOADLENGTH_64: 3,
            READ_DATA: 4
        },
        FV8 = Buffer.allocUnsafe(0),
        EV8 = {
            string: 1,
            typedArray: 2,
            arrayBuffer: 3,
            blob: 4
        };
    CcQ.exports = {
        uid: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
        sentCloseFrameState: VV8,
        staticPropertyDescriptors: WV8,
        states: KV8,
        opcodes: HV8,
        maxUnsigned16Bit: 65535,
        parserStates: DV8,
        emptyBuffer: FV8,
        sendHints: EV8
    }
});
