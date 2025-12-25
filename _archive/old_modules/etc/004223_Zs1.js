var Zs1 = U((rjB) => {
    Object.defineProperty(rjB, "__esModule", {
        value: !0
    });
    rjB.LoginTicket = void 0;
    class ojB {
        constructor(A, Q) {
            this.envelope = A, this.payload = Q
        }
        getEnvelope() {
            return this.envelope
        }
        getPayload() {
            return this.payload
        }
        getUserId() {
            let A = this.getPayload();
            if (A && A.sub) return A.sub;
            return null
        }
        getAttributes() {
            return {
                envelope: this.getEnvelope(),
                payload: this.getPayload()
            }
        }
    }
    rjB.LoginTicket = ojB
});
