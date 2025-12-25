var Z9A = U((WE2) => {
    Object.defineProperty(WE2, "__esModule", {
        value: !0
    });
    WE2.InterceptingListenerImpl = void 0;
    WE2.statusOrFromValue = W$5;
    WE2.statusOrFromError = K$5;
    WE2.isInterceptingListener = V$5;
    var I$5 = JD();

    function W$5(A) {
        return {
            ok: !0,
            value: A
        }
    }

    function K$5(A) {
        var Q;
        return {
            ok: !1,
            error: Object.assign(Object.assign({}, A), {
                metadata: (Q = A.metadata) !== null && Q !== void 0 ? Q : new I$5.Metadata
            })
        }
    }

    function V$5(A) {
        return A.onReceiveMetadata !== void 0 && A.onReceiveMetadata.length === 1
    }
    class IE2 {
        constructor(A, Q) {
            this.listener = A, this.nextListener = Q, this.processingMetadata = !1, this.hasPendingMessage = !1, this.processingMessage = !1, this.pendingStatus = null
        }
        processPendingMessage() {
            if (this.hasPendingMessage) this.nextListener.onReceiveMessage(this.pendingMessage), this.pendingMessage = null, this.hasPendingMessage = !1
        }
        processPendingStatus() {
            if (this.pendingStatus) this.nextListener.onReceiveStatus(this.pendingStatus)
        }
        onReceiveMetadata(A) {
            this.processingMetadata = !0, this.listener.onReceiveMetadata(A, (Q) => {
                this.processingMetadata = !1, this.nextListener.onReceiveMetadata(Q), this.processPendingMessage(), this.processPendingStatus()
            })
        }
        onReceiveMessage(A) {
            this.processingMessage = !0, this.listener.onReceiveMessage(A, (Q) => {
                if (this.processingMessage = !1, this.processingMetadata) this.pendingMessage = Q, this.hasPendingMessage = !0;
                else this.nextListener.onReceiveMessage(Q), this.processPendingStatus()
            })
        }
        onReceiveStatus(A) {
            this.listener.onReceiveStatus(A, (Q) => {
                if (this.processingMetadata || this.processingMessage) this.pendingStatus = Q;
                else this.nextListener.onReceiveStatus(Q)
            })
        }
    }
    WE2.InterceptingListenerImpl = IE2
});
