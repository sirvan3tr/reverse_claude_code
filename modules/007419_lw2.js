var lw2 = U((pw2) => {
    Object.defineProperty(pw2, "__esModule", {
        value: !0
    });
    pw2.RoundRobinLoadBalancer = void 0;
    pw2.setup = WR5;
    var mw2 = io(),
        gF = O$(),
        NxA = pm(),
        ZR5 = eZ(),
        YR5 = E3(),
        gw2 = lw(),
        JR5 = wxA(),
        XR5 = "round_robin";

    function uw2(A) {
        ZR5.trace(YR5.LogVerbosity.DEBUG, XR5, A)
    }
    var ZY1 = "round_robin";
    class YY1 {
        getLoadBalancerName() {
            return ZY1
        }
        constructor() {}
        toJsonObject() {
            return {
                [ZY1]: {}
            }
        }
        static createFromJson(A) {
            return new YY1
        }
    }
    class dw2 {
        constructor(A, Q = 0) {
            this.children = A, this.nextIndex = Q
        }
        pick(A) {
            let Q = this.children[this.nextIndex].picker;
            return this.nextIndex = (this.nextIndex + 1) % this.children.length, Q.pick(A)
        }
        peekNextEndpoint() {
            return this.children[this.nextIndex].endpoint
        }
    }

    function IR5(A, Q) {
        return [...A.slice(Q), ...A.slice(0, Q)]
    }
    class YK0 {
        constructor(A) {
            this.channelControlHelper = A, this.children = [], this.currentState = gF.ConnectivityState.IDLE, this.currentReadyPicker = null, this.updatesPaused = !1, this.lastError = null, this.childChannelControlHelper = (0, mw2.createChildChannelControlHelper)(A, {
                updateState: (Q, B, G) => {
                    if (this.currentState === gF.ConnectivityState.READY && Q !== gF.ConnectivityState.READY) this.channelControlHelper.requestReresolution();
                    if (G) this.lastError = G;
                    this.calculateAndUpdateState()
                }
            })
        }
        countChildrenWithState(A) {
            return this.children.filter((Q) => Q.getConnectivityState() === A).length
        }
        calculateAndUpdateState() {
            if (this.updatesPaused) return;
            if (this.countChildrenWithState(gF.ConnectivityState.READY) > 0) {
                let A = this.children.filter((B) => B.getConnectivityState() === gF.ConnectivityState.READY),
                    Q = 0;
                if (this.currentReadyPicker !== null) {
                    let B = this.currentReadyPicker.peekNextEndpoint();
                    if (Q = A.findIndex((G) => (0, gw2.endpointEqual)(G.getEndpoint(), B)), Q < 0) Q = 0
                }
                this.updateState(gF.ConnectivityState.READY, new dw2(A.map((B) => ({
                    endpoint: B.getEndpoint(),
                    picker: B.getPicker()
                })), Q), null)
            } else if (this.countChildrenWithState(gF.ConnectivityState.CONNECTING) > 0) this.updateState(gF.ConnectivityState.CONNECTING, new NxA.QueuePicker(this), null);
            else if (this.countChildrenWithState(gF.ConnectivityState.TRANSIENT_FAILURE) > 0) {
                let A = `round_robin: No connection established. Last error: ${this.lastError}`;
                this.updateState(gF.ConnectivityState.TRANSIENT_FAILURE, new NxA.UnavailablePicker({
                    details: A
                }), A)
            } else this.updateState(gF.ConnectivityState.IDLE, new NxA.QueuePicker(this), null);
            for (let A of this.children)
                if (A.getConnectivityState() === gF.ConnectivityState.IDLE) A.exitIdle()
        }
        updateState(A, Q, B) {
            if (uw2(gF.ConnectivityState[this.currentState] + " -> " + gF.ConnectivityState[A]), A === gF.ConnectivityState.READY) this.currentReadyPicker = Q;
            else this.currentReadyPicker = null;
            this.currentState = A, this.channelControlHelper.updateState(A, Q, B)
        }
        resetSubchannelList() {
            for (let A of this.children) A.destroy();
            this.children = []
        }
        updateAddressList(A, Q, B, G) {
            if (!(Q instanceof YY1)) return !1;
            if (!A.ok) {
                if (this.children.length === 0) this.updateState(gF.ConnectivityState.TRANSIENT_FAILURE, new NxA.UnavailablePicker(A.error), A.error.details);
                return !0
            }
            let Z = Math.random() * A.value.length | 0,
                Y = IR5(A.value, Z);
            if (this.resetSubchannelList(), Y.length === 0) {
                let J = `No addresses resolved. Resolution note: ${G}`;
                this.updateState(gF.ConnectivityState.TRANSIENT_FAILURE, new NxA.UnavailablePicker({
                    details: J
                }), J)
            }
            uw2("Connect to endpoint list " + Y.map(gw2.endpointToString)), this.updatesPaused = !0, this.children = Y.map((J) => new JR5.LeafLoadBalancer(J, this.childChannelControlHelper, B, G));
            for (let J of this.children) J.startConnecting();
            return this.updatesPaused = !1, this.calculateAndUpdateState(), !0
        }
        exitIdle() {}
        resetBackoff() {}
        destroy() {
            this.resetSubchannelList()
        }
        getTypeName() {
            return ZY1
        }
    }
    pw2.RoundRobinLoadBalancer = YK0;

    function WR5() {
        (0, mw2.registerLoadBalancerType)(ZY1, YK0, YY1)
    }
});
