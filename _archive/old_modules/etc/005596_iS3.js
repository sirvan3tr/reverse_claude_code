var iS3 = () => {
    let A = {
        string: {
            unit: "字元",
            verb: "擁有"
        },
        file: {
            unit: "位元組",
            verb: "擁有"
        },
        array: {
            unit: "項目",
            verb: "擁有"
        },
        set: {
            unit: "項目",
            verb: "擁有"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "number";
                case "object": {
                    if (Array.isArray(Z)) return "array";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "輸入",
            email: "郵件地址",
            url: "URL",
            emoji: "emoji",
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
            datetime: "ISO 日期時間",
            date: "ISO 日期",
            time: "ISO 時間",
            duration: "ISO 期間",
            ipv4: "IPv4 位址",
            ipv6: "IPv6 位址",
            cidrv4: "IPv4 範圍",
            cidrv6: "IPv6 範圍",
            base64: "base64 編碼字串",
            base64url: "base64url 編碼字串",
            json_string: "JSON 字串",
            e164: "E.164 數值",
            jwt: "JWT",
            template_literal: "輸入"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `無效的輸入值：預期為 ${Z.expected}，但收到 ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `無效的輸入值：預期為 ${cB(Z.values[0])}`;
                return `無效的選項：預期為以下其中之一 ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `數值過大：預期 ${Z.origin??"值"} 應為 ${Y}${Z.maximum.toString()} ${J.unit??"個元素"}`;
                return `數值過大：預期 ${Z.origin??"值"} 應為 ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `數值過小：預期 ${Z.origin} 應為 ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `數值過小：預期 ${Z.origin} 應為 ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `無效的字串：必須以 "${Y.prefix}" 開頭`;
                if (Y.format === "ends_with") return `無效的字串：必須以 "${Y.suffix}" 結尾`;
                if (Y.format === "includes") return `無效的字串：必須包含 "${Y.includes}"`;
                if (Y.format === "regex") return `無效的字串：必須符合格式 ${Y.pattern}`;
                return `無效的 ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `無效的數字：必須為 ${Z.divisor} 的倍數`;
            case "unrecognized_keys":
                return `無法識別的鍵值${Z.keys.length>1?"們":""}：${EQ(Z.keys,"、")}`;
            case "invalid_key":
                return `${Z.origin} 中有無效的鍵值`;
            case "invalid_union":
                return "無效的輸入值";
            case "invalid_element":
                return `${Z.origin} 中有無效的值`;
            default:
                return "無效的輸入值"
        }
    }
};
