var pm = U((NF2) => {
    Object.defineProperty(NF2, "__esModule", {
        value: !0
    });
    NF2.QueuePicker = NF2.UnavailablePicker = NF2.PickResultType = void 0;
    var KC5 = JD(),
        VC5 = E3(),
        tG1;
    (function(A) {
        A[A.COMPLETE = 0] = "COMPLETE", A[A.QUEUE = 1] = "QUEUE", A[A.TRANSIENT_FAILURE = 2] = "TRANSIENT_FAILURE", A[A.DROP = 3] = "DROP"
    })(tG1 || (NF2.PickResultType = tG1 = {}));
    class wF2 {
        constructor(A) {
            this.status = Object.assign({
                code: VC5.Status.UNAVAILABLE,
                details: "No connection established",
                metadata: new KC5.Metadata
            }, A)
        }
        pick(A) {
            return {
                pickResultType: tG1.TRANSIENT_FAILURE,
                subchannel: null,
                status: this.status,
                onCallStarted: null,
                onCallEnded: null
            }
        }
    }
    NF2.UnavailablePicker = wF2;
    class qF2 {
        constructor(A, Q) {
            this.loadBalancer = A, this.childPicker = Q, this.calledExitIdle = !1
        }
        pick(A) {
            if (!this.calledExitIdle) process.nextTick(() => {
                this.loadBalancer.exitIdle()
            }), this.calledExitIdle = !0;
            if (this.childPicker) return this.childPicker.pick(A);
            else return {
                pickResultType: tG1.QUEUE,
                subchannel: null,
                status: null,
                onCallStarted: null,
                onCallEnded: null
            }
        }
    }
    NF2.QueuePicker = qF2
});
