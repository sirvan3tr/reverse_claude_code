var UNQ = U(($NQ) => {
    Object.defineProperty($NQ, "__esModule", {
        value: !0
    });
    $NQ.warning = void 0;
    $NQ.stsRegionDefaultResolver = t36;
    var CNQ = AW(),
        s36 = MU();

    function t36(A = {}) {
        return (0, s36.loadConfig)({
            ...CNQ.NODE_REGION_CONFIG_OPTIONS,
            async default () {
                if (!$NQ.warning.silence) console.warn("@aws-sdk - WARN - default STS region of us-east-1 used. See @aws-sdk/credential-providers README and set a region explicitly.");
                return "us-east-1"
            }
        }, {
            ...CNQ.NODE_REGION_CONFIG_FILE_OPTIONS,
            ...A
        })
    }
    $NQ.warning = {
        silence: !1
    }
});
