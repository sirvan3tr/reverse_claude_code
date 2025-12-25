var vF2 = U((xF2) => {
    Object.defineProperty(xF2, "__esModule", {
        value: !0
    });
    xF2.ResolvingLoadBalancer = void 0;
    var MC5 = io(),
        RC5 = ZI0(),
        cw = O$(),
        TF2 = mP(),
        gSA = pm(),
        _C5 = FVA(),
        YI0 = E3(),
        jC5 = JD(),
        TC5 = eZ(),
        PC5 = E3(),
        SC5 = L$(),
        xC5 = AZ1(),
        yC5 = "resolving_load_balancer";

    function PF2(A) {
        TC5.trace(PC5.LogVerbosity.DEBUG, yC5, A)
    }
    var vC5 = ["SERVICE_AND_METHOD", "SERVICE", "EMPTY"];

    function kC5(A, Q, B, G) {
        for (let Z of B.name) switch (G) {
            case "EMPTY":
                if (!Z.service && !Z.method) return !0;
                break;
            case "SERVICE":
                if (Z.service === A && !Z.method) return !0;
                break;
            case "SERVICE_AND_METHOD":
                if (Z.service === A && Z.method === Q) return !0
        }
        return !1
    }

    function bC5(A, Q, B, G) {
        for (let Z of B)
            if (kC5(A, Q, Z, G)) return Z;
        return null
    }

    function fC5(A) {
        return {
            invoke(Q, B) {
                var G, Z;
                let Y = Q.split("/").filter((I) => I.length > 0),
                    J = (G = Y[0]) !== null && G !== void 0 ? G : "",
                    X = (Z = Y[1]) !== null && Z !== void 0 ? Z : "";
                if (A && A.methodConfig)
                    for (let I of vC5) {
                        let W = bC5(J, X, A.methodConfig, I);
                        if (W) return {
                            methodConfig: W,
                            pickInformation: {},
                            status: YI0.Status.OK,
                            dynamicFilterFactories: []
                        }
                    }
                return {
                    methodConfig: {
                        name: []
                    },
                    pickInformation: {},
                    status: YI0.Status.OK,
                    dynamicFilterFactories: []
                }
            },
            unref() {}
        }
    }
    class SF2 {
        constructor(A, Q, B, G, Z) {
            if (this.target = A, this.channelControlHelper = Q, this.channelOptions = B, this.onSuccessfulResolution = G, this.onFailedResolution = Z, this.latestChildState = cw.ConnectivityState.IDLE, this.latestChildPicker = new gSA.QueuePicker(this), this.latestChildErrorMessage = null, this.currentState = cw.ConnectivityState.IDLE, this.previousServiceConfig = null, this.continueResolving = !1, B["grpc.service_config"]) this.defaultServiceConfig = (0, RC5.validateServiceConfig)(JSON.parse(B["grpc.service_config"]));
            else this.defaultServiceConfig = {
                loadBalancingConfig: [],
                methodConfig: []
            };
            this.updateState(cw.ConnectivityState.IDLE, new gSA.QueuePicker(this), null), this.childLoadBalancer = new xC5.ChildLoadBalancerHandler({
                createSubchannel: Q.createSubchannel.bind(Q),
                requestReresolution: () => {
                    if (this.backoffTimeout.isRunning()) PF2("requestReresolution delayed by backoff timer until " + this.backoffTimeout.getEndTime().toISOString()), this.continueResolving = !0;
                    else this.updateResolution()
                },
                updateState: (J, X, I) => {
                    this.latestChildState = J, this.latestChildPicker = X, this.latestChildErrorMessage = I, this.updateState(J, X, I)
                },
                addChannelzChild: Q.addChannelzChild.bind(Q),
                removeChannelzChild: Q.removeChannelzChild.bind(Q)
            }), this.innerResolver = (0, TF2.createResolver)(A, this.handleResolverResult.bind(this), B);
            let Y = {
                initialDelay: B["grpc.initial_reconnect_backoff_ms"],
                maxDelay: B["grpc.max_reconnect_backoff_ms"]
            };
            this.backoffTimeout = new _C5.BackoffTimeout(() => {
                if (this.continueResolving) this.updateResolution(), this.continueResolving = !1;
                else this.updateState(this.latestChildState, this.latestChildPicker, this.latestChildErrorMessage)
            }, Y), this.backoffTimeout.unref()
        }
        handleResolverResult(A, Q, B, G) {
            var Z, Y;
            this.backoffTimeout.stop(), this.backoffTimeout.reset();
            let J = !0,
                X = null;
            if (B === null) X = this.defaultServiceConfig;
            else if (B.ok) X = B.value;
            else if (this.previousServiceConfig !== null) X = this.previousServiceConfig;
            else J = !1, this.handleResolutionFailure(B.error);
            if (X !== null) {
                let I = (Z = X === null || X === void 0 ? void 0 : X.loadBalancingConfig) !== null && Z !== void 0 ? Z : [],
                    W = (0, MC5.selectLbConfigFromList)(I, !0);
                if (W === null) J = !1, this.handleResolutionFailure({
                    code: YI0.Status.UNAVAILABLE,
                    details: "All load balancer options in service config are not compatible",
                    metadata: new jC5.Metadata
                });
                else J = this.childLoadBalancer.updateAddressList(A, W, Object.assign(Object.assign({}, this.channelOptions), Q), G)
            }
            if (J) this.onSuccessfulResolution(X, (Y = Q[TF2.CHANNEL_ARGS_CONFIG_SELECTOR_KEY]) !== null && Y !== void 0 ? Y : fC5(X));
            return J
        }
        updateResolution() {
            if (this.innerResolver.updateResolution(), this.currentState === cw.ConnectivityState.IDLE) this.updateState(cw.ConnectivityState.CONNECTING, this.latestChildPicker, this.latestChildErrorMessage);
            this.backoffTimeout.runOnce()
        }
        updateState(A, Q, B) {
            if (PF2((0, SC5.uriToString)(this.target) + " " + cw.ConnectivityState[this.currentState] + " -> " + cw.ConnectivityState[A]), A === cw.ConnectivityState.IDLE) Q = new gSA.QueuePicker(this, Q);
            this.currentState = A, this.channelControlHelper.updateState(A, Q, B)
        }
        handleResolutionFailure(A) {
            if (this.latestChildState === cw.ConnectivityState.IDLE) this.updateState(cw.ConnectivityState.TRANSIENT_FAILURE, new gSA.UnavailablePicker(A), A.details), this.onFailedResolution(A)
        }
        exitIdle() {
            if (this.currentState === cw.ConnectivityState.IDLE || this.currentState === cw.ConnectivityState.TRANSIENT_FAILURE)
                if (this.backoffTimeout.isRunning()) this.continueResolving = !0;
                else this.updateResolution();
            this.childLoadBalancer.exitIdle()
        }
        updateAddressList(A, Q) {
            throw Error("updateAddressList not supported on ResolvingLoadBalancer")
        }
        resetBackoff() {
            this.backoffTimeout.reset(), this.childLoadBalancer.resetBackoff()
        }
        destroy() {
            this.childLoadBalancer.destroy(), this.innerResolver.destroy(), this.backoffTimeout.reset(), this.backoffTimeout.stop(), this.latestChildState = cw.ConnectivityState.IDLE, this.latestChildPicker = new gSA.QueuePicker(this), this.currentState = cw.ConnectivityState.IDLE, this.previousServiceConfig = null, this.continueResolving = !1
        }
        getTypeName() {
            return "resolving_load_balancer"
        }
    }
    xF2.ResolvingLoadBalancer = SF2
});
