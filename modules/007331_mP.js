var mP = U((YF2) => {
    Object.defineProperty(YF2, "__esModule", {
        value: !0
    });
    YF2.CHANNEL_ARGS_CONFIG_SELECTOR_KEY = void 0;
    YF2.registerResolver = Uz5;
    YF2.registerDefaultScheme = wz5;
    YF2.createResolver = qz5;
    YF2.getDefaultAuthority = Nz5;
    YF2.mapUriDefaultScheme = Lz5;
    var AI0 = L$();
    YF2.CHANNEL_ARGS_CONFIG_SELECTOR_KEY = "grpc.internal.config_selector";
    var VVA = {},
        eX0 = null;

    function Uz5(A, Q) {
        VVA[A] = Q
    }

    function wz5(A) {
        eX0 = A
    }

    function qz5(A, Q, B) {
        if (A.scheme !== void 0 && A.scheme in VVA) return new VVA[A.scheme](A, Q, B);
        else throw Error(`No resolver could be created for target ${(0,AI0.uriToString)(A)}`)
    }

    function Nz5(A) {
        if (A.scheme !== void 0 && A.scheme in VVA) return VVA[A.scheme].getDefaultAuthority(A);
        else throw Error(`Invalid target ${(0,AI0.uriToString)(A)}`)
    }

    function Lz5(A) {
        if (A.scheme === void 0 || !(A.scheme in VVA))
            if (eX0 !== null) return {
                scheme: eX0,
                authority: void 0,
                path: (0, AI0.uriToString)(A)
            };
            else return null;
        return A
    }
});
