var OsA = U((hAB) => {
    Object.defineProperty(hAB, "__esModule", {
        value: !0
    });
    hAB.NonRecordingSpan = void 0;
    var yS8 = LsA();
    class fAB {
        constructor(A = yS8.INVALID_SPAN_CONTEXT) {
            this._spanContext = A
        }
        spanContext() {
            return this._spanContext
        }
        setAttribute(A, Q) {
            return this
        }
        setAttributes(A) {
            return this
        }
        addEvent(A, Q) {
            return this
        }
        addLink(A) {
            return this
        }
        addLinks(A) {
            return this
        }
        setStatus(A) {
            return this
        }
        updateName(A) {
            return this
        }
        end(A) {}
        isRecording() {
            return !1
        }
        recordException(A, Q) {}
    }
    hAB.NonRecordingSpan = fAB
});
