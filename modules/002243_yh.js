var yh = U((t66) => {
    var GqQ = LA("os"),
        TP1 = LA("process"),
        n66 = Wy(),
        ZqQ = {
            isCrtAvailable: !1
        },
        a66 = () => {
            if (ZqQ.isCrtAvailable) return ["md/crt-avail"];
            return null
        },
        YqQ = ({
            serviceId: A,
            clientVersion: Q
        }) => {
            return async (B) => {
                let G = [
                        ["aws-sdk-js", Q],
                        ["ua", "2.1"],
                        [`os/${GqQ.platform()}`, GqQ.release()],
                        ["lang/js"],
                        ["md/nodejs", `${TP1.versions.node}`]
                    ],
                    Z = a66();
                if (Z) G.push(Z);
                if (A) G.push([`api/${A}`, Q]);
                if (TP1.env.AWS_EXECUTION_ENV) G.push([`exec-env/${TP1.env.AWS_EXECUTION_ENV}`]);
                let Y = await B?.userAgentAppId?.();
                return Y ? [...G, [`app/${Y}`]] : [...G]
            }
        },
        o66 = YqQ,
        JqQ = "AWS_SDK_UA_APP_ID",
        XqQ = "sdk_ua_app_id",
        r66 = "sdk-ua-app-id",
        s66 = {
            environmentVariableSelector: (A) => A[JqQ],
            configFileSelector: (A) => A[XqQ] ?? A[r66],
            default: n66.DEFAULT_UA_APP_ID
        };
    t66.NODE_APP_ID_CONFIG_OPTIONS = s66;
    t66.UA_APP_ID_ENV_NAME = JqQ;
    t66.UA_APP_ID_INI_NAME = XqQ;
    t66.createDefaultUserAgentProvider = YqQ;
    t66.crtAvailability = ZqQ;
    t66.defaultUserAgent = o66
});
