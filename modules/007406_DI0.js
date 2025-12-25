var DI0 = U((DU2) => {
    Object.defineProperty(DU2, "__esModule", {
        value: !0
    });
    DU2.ChannelImplementation = void 0;
    var KO5 = DVA(),
        VO5 = yW0();
    class HU2 {
        constructor(A, Q, B) {
            if (typeof A !== "string") throw TypeError("Channel target must be a string");
            if (!(Q instanceof KO5.ChannelCredentials)) throw TypeError("Channel credentials must be a ChannelCredentials object");
            if (B) {
                if (typeof B !== "object") throw TypeError("Channel options must be an object")
            }
            this.internalChannel = new VO5.InternalChannel(A, Q, B)
        }
        close() {
            this.internalChannel.close()
        }
        getTarget() {
            return this.internalChannel.getTarget()
        }
        getConnectivityState(A) {
            return this.internalChannel.getConnectivityState(A)
        }
        watchConnectivityState(A, Q, B) {
            this.internalChannel.watchConnectivityState(A, Q, B)
        }
        getChannelzRef() {
            return this.internalChannel.getChannelzRef()
        }
        createCall(A, Q, B, G, Z) {
            if (typeof A !== "string") throw TypeError("Channel#createCall: method must be a string");
            if (!(typeof Q === "number" || Q instanceof Date)) throw TypeError("Channel#createCall: deadline must be a number or Date");
            return this.internalChannel.createCall(A, Q, B, G, Z)
        }
    }
    DU2.ChannelImplementation = HU2
});
