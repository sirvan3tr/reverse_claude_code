var gh = U((g36) => {
    var _36 = AW(),
        XNQ = MU(),
        j36 = KK(),
        T36 = "AWS_EXECUTION_ENV",
        INQ = "AWS_REGION",
        WNQ = "AWS_DEFAULT_REGION",
        P36 = "AWS_EC2_METADATA_DISABLED",
        S36 = ["in-region", "cross-region", "mobile", "standard", "legacy"],
        x36 = "/latest/meta-data/placement/region",
        y36 = "AWS_DEFAULTS_MODE",
        v36 = "defaults_mode",
        k36 = {
            environmentVariableSelector: (A) => {
                return A[y36]
            },
            configFileSelector: (A) => {
                return A[v36]
            },
            default: "legacy"
        },
        b36 = ({
            region: A = XNQ.loadConfig(_36.NODE_REGION_CONFIG_OPTIONS),
            defaultsMode: Q = XNQ.loadConfig(k36)
        } = {}) => j36.memoize(async () => {
            let B = typeof Q === "function" ? await Q() : Q;
            switch (B?.toLowerCase()) {
                case "auto":
                    return f36(A);
                case "in-region":
                case "cross-region":
                case "mobile":
                case "standard":
                case "legacy":
                    return Promise.resolve(B?.toLocaleLowerCase());
                case void 0:
                    return Promise.resolve("legacy");
                default:
                    throw Error(`Invalid parameter for "defaultsMode", expect ${S36.join(", ")}, got ${B}`)
            }
        }),
        f36 = async (A) => {
            if (A) {
                let Q = typeof A === "function" ? await A() : A,
                    B = await h36();
                if (!B) return "standard";
                if (Q === B) return "in-region";
                else return "cross-region"
            }
            return "standard"
        }, h36 = async () => {
            if (process.env[T36] && (process.env[INQ] || process.env[WNQ])) return process.env[INQ] ?? process.env[WNQ];
            if (!process.env[P36]) try {
                let {
                    getInstanceMetadataEndpoint: A,
                    httpRequest: Q
                } = await Promise.resolve().then(() => l(HAA())), B = await A();
                return (await Q({
                    ...B,
                    path: x36
                })).toString()
            } catch (A) {}
        };
    g36.resolveDefaultsModeConfig = b36
});
