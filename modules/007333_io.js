var io = U((DF2) => {
    Object.defineProperty(DF2, "__esModule", {
        value: !0
    });
    DF2.createChildChannelControlHelper = bz5;
    DF2.registerLoadBalancerType = fz5;
    DF2.registerDefaultLoadBalancerType = hz5;
    DF2.createLoadBalancer = gz5;
    DF2.isLoadBalancerNameRegistered = uz5;
    DF2.parseLoadBalancingConfig = HF2;
    DF2.getDefaultConfig = mz5;
    DF2.selectLbConfigFromList = dz5;
    var vz5 = eZ(),
        kz5 = E3();

    function bz5(A, Q) {
        var B, G, Z, Y, J, X, I, W, K, V;
        return {
            createSubchannel: (G = (B = Q.createSubchannel) === null || B === void 0 ? void 0 : B.bind(Q)) !== null && G !== void 0 ? G : A.createSubchannel.bind(A),
            updateState: (Y = (Z = Q.updateState) === null || Z === void 0 ? void 0 : Z.bind(Q)) !== null && Y !== void 0 ? Y : A.updateState.bind(A),
            requestReresolution: (X = (J = Q.requestReresolution) === null || J === void 0 ? void 0 : J.bind(Q)) !== null && X !== void 0 ? X : A.requestReresolution.bind(A),
            addChannelzChild: (W = (I = Q.addChannelzChild) === null || I === void 0 ? void 0 : I.bind(Q)) !== null && W !== void 0 ? W : A.addChannelzChild.bind(A),
            removeChannelzChild: (V = (K = Q.removeChannelzChild) === null || K === void 0 ? void 0 : K.bind(Q)) !== null && V !== void 0 ? V : A.removeChannelzChild.bind(A)
        }
    }
    var lo = {},
        hSA = null;

    function fz5(A, Q, B) {
        lo[A] = {
            LoadBalancer: Q,
            LoadBalancingConfig: B
        }
    }

    function hz5(A) {
        hSA = A
    }

    function gz5(A, Q) {
        let B = A.getLoadBalancerName();
        if (B in lo) return new lo[B].LoadBalancer(Q);
        else return null
    }

    function uz5(A) {
        return A in lo
    }

    function HF2(A) {
        let Q = Object.keys(A);
        if (Q.length !== 1) throw Error("Provided load balancing config has multiple conflicting entries");
        let B = Q[0];
        if (B in lo) try {
            return lo[B].LoadBalancingConfig.createFromJson(A[B])
        } catch (G) {
            throw Error(`${B}: ${G.message}`)
        } else throw Error(`Unrecognized load balancing config name ${B}`)
    }

    function mz5() {
        if (!hSA) throw Error("No default load balancer type registered");
        return new lo[hSA].LoadBalancingConfig
    }

    function dz5(A, Q = !1) {
        for (let B of A) try {
            return HF2(B)
        } catch (G) {
            (0, vz5.log)(kz5.LogVerbosity.DEBUG, "Config parsing failed with error", G.message);
            continue
        }
        if (Q)
            if (hSA) return new lo[hSA].LoadBalancingConfig;
            else return null;
        else return null
    }
});
