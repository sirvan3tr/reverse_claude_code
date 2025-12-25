var AZ1 = U((_F2) => {
    Object.defineProperty(_F2, "__esModule", {
        value: !0
    });
    _F2.ChildLoadBalancerHandler = void 0;
    var NC5 = io(),
        LC5 = O$(),
        OC5 = "child_load_balancer_helper";
    class RF2 {
        constructor(A) {
            this.channelControlHelper = A, this.currentChild = null, this.pendingChild = null, this.latestConfig = null, this.ChildPolicyHelper = class {
                constructor(Q) {
                    this.parent = Q, this.child = null
                }
                createSubchannel(Q, B) {
                    return this.parent.channelControlHelper.createSubchannel(Q, B)
                }
                updateState(Q, B, G) {
                    var Z;
                    if (this.calledByPendingChild()) {
                        if (Q === LC5.ConnectivityState.CONNECTING) return;
                        (Z = this.parent.currentChild) === null || Z === void 0 || Z.destroy(), this.parent.currentChild = this.parent.pendingChild, this.parent.pendingChild = null
                    } else if (!this.calledByCurrentChild()) return;
                    this.parent.channelControlHelper.updateState(Q, B, G)
                }
                requestReresolution() {
                    var Q;
                    let B = (Q = this.parent.pendingChild) !== null && Q !== void 0 ? Q : this.parent.currentChild;
                    if (this.child === B) this.parent.channelControlHelper.requestReresolution()
                }
                setChild(Q) {
                    this.child = Q
                }
                addChannelzChild(Q) {
                    this.parent.channelControlHelper.addChannelzChild(Q)
                }
                removeChannelzChild(Q) {
                    this.parent.channelControlHelper.removeChannelzChild(Q)
                }
                calledByPendingChild() {
                    return this.child === this.parent.pendingChild
                }
                calledByCurrentChild() {
                    return this.child === this.parent.currentChild
                }
            }
        }
        configUpdateRequiresNewPolicyInstance(A, Q) {
            return A.getLoadBalancerName() !== Q.getLoadBalancerName()
        }
        updateAddressList(A, Q, B, G) {
            let Z;
            if (this.currentChild === null || this.latestConfig === null || this.configUpdateRequiresNewPolicyInstance(this.latestConfig, Q)) {
                let Y = new this.ChildPolicyHelper(this),
                    J = (0, NC5.createLoadBalancer)(Q, Y);
                if (Y.setChild(J), this.currentChild === null) this.currentChild = J, Z = this.currentChild;
                else {
                    if (this.pendingChild) this.pendingChild.destroy();
                    this.pendingChild = J, Z = this.pendingChild
                }
            } else if (this.pendingChild === null) Z = this.currentChild;
            else Z = this.pendingChild;
            return this.latestConfig = Q, Z.updateAddressList(A, Q, B, G)
        }
        exitIdle() {
            if (this.currentChild) {
                if (this.currentChild.exitIdle(), this.pendingChild) this.pendingChild.exitIdle()
            }
        }
        resetBackoff() {
            if (this.currentChild) {
                if (this.currentChild.resetBackoff(), this.pendingChild) this.pendingChild.resetBackoff()
            }
        }
        destroy() {
            if (this.currentChild) this.currentChild.destroy(), this.currentChild = null;
            if (this.pendingChild) this.pendingChild.destroy(), this.pendingChild = null
        }
        getTypeName() {
            return OC5
        }
    }
    _F2.ChildLoadBalancerHandler = RF2
});
