var lS3 = () => {
    let A = {
        string: {
            unit: "字符",
            verb: "包含"
        },
        file: {
            unit: "字节",
            verb: "包含"
        },
        array: {
            unit: "项",
            verb: "包含"
        },
        set: {
            unit: "项",
            verb: "包含"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "非数字(NaN)" : "数字";
                case "object": {
                    if (Array.isArray(Z)) return "数组";
                    if (Z === null) return "空值(null)";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "输入",
            email: "电子邮件",
            url: "URL",
            emoji: "表情符号",
            uuid: "UUID",
            uuidv4: "UUIDv4",
            uuidv6: "UUIDv6",
            nanoid: "nanoid",
            guid: "GUID",
            cuid: "cuid",
            cuid2: "cuid2",
            ulid: "ULID",
            xid: "XID",
            ksuid: "KSUID",
            datetime: "ISO日期时间",
            date: "ISO日期",
            time: "ISO时间",
            duration: "ISO时长",
            ipv4: "IPv4地址",
            ipv6: "IPv6地址",
            cidrv4: "IPv4网段",
            cidrv6: "IPv6网段",
            base64: "base64编码字符串",
            base64url: "base64url编码字符串",
            json_string: "JSON字符串",
            e164: "E.164号码",
            jwt: "JWT",
            template_literal: "输入"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `无效输入：期望 ${Z.expected}，实际接收 ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `无效输入：期望 ${cB(Z.values[0])}`;
                return `无效选项：期望以下之一 ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `数值过大：期望 ${Z.origin??"值"} ${Y}${Z.maximum.toString()} ${J.unit??"个元素"}`;
                return `数值过大：期望 ${Z.origin??"值"} ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `数值过小：期望 ${Z.origin} ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `数值过小：期望 ${Z.origin} ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `无效字符串：必须以 "${Y.prefix}" 开头`;
                if (Y.format === "ends_with") return `无效字符串：必须以 "${Y.suffix}" 结尾`;
                if (Y.format === "includes") return `无效字符串：必须包含 "${Y.includes}"`;
                if (Y.format === "regex") return `无效字符串：必须满足正则表达式 ${Y.pattern}`;
                return `无效${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `无效数字：必须是 ${Z.divisor} 的倍数`;
            case "unrecognized_keys":
                return `出现未知的键(key): ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `${Z.origin} 中的键(key)无效`;
            case "invalid_union":
                return "无效输入";
            case "invalid_element":
                return `${Z.origin} 中包含无效值(value)`;
            default:
                return "无效输入"
        }
    }
};
