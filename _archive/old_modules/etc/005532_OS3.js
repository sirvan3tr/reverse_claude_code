var OS3 = () => {
    let A = {
        string: {
            unit: "文字",
            verb: "である"
        },
        file: {
            unit: "バイト",
            verb: "である"
        },
        array: {
            unit: "要素",
            verb: "である"
        },
        set: {
            unit: "要素",
            verb: "である"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "数値";
                case "object": {
                    if (Array.isArray(Z)) return "配列";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "入力値",
            email: "メールアドレス",
            url: "URL",
            emoji: "絵文字",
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
            datetime: "ISO日時",
            date: "ISO日付",
            time: "ISO時刻",
            duration: "ISO期間",
            ipv4: "IPv4アドレス",
            ipv6: "IPv6アドレス",
            cidrv4: "IPv4範囲",
            cidrv6: "IPv6範囲",
            base64: "base64エンコード文字列",
            base64url: "base64urlエンコード文字列",
            json_string: "JSON文字列",
            e164: "E.164番号",
            jwt: "JWT",
            template_literal: "入力値"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `無効な入力: ${Z.expected}が期待されましたが、${B(Z.input)}が入力されました`;
            case "invalid_value":
                if (Z.values.length === 1) return `無効な入力: ${cB(Z.values[0])}が期待されました`;
                return `無効な選択: ${EQ(Z.values,"、")}のいずれかである必要があります`;
            case "too_big": {
                let Y = Z.inclusive ? "以下である" : "より小さい",
                    J = Q(Z.origin);
                if (J) return `大きすぎる値: ${Z.origin??"値"}は${Z.maximum.toString()}${J.unit??"要素"}${Y}必要があります`;
                return `大きすぎる値: ${Z.origin??"値"}は${Z.maximum.toString()}${Y}必要があります`
            }
            case "too_small": {
                let Y = Z.inclusive ? "以上である" : "より大きい",
                    J = Q(Z.origin);
                if (J) return `小さすぎる値: ${Z.origin}は${Z.minimum.toString()}${J.unit}${Y}必要があります`;
                return `小さすぎる値: ${Z.origin}は${Z.minimum.toString()}${Y}必要があります`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `無効な文字列: "${Y.prefix}"で始まる必要があります`;
                if (Y.format === "ends_with") return `無効な文字列: "${Y.suffix}"で終わる必要があります`;
                if (Y.format === "includes") return `無効な文字列: "${Y.includes}"を含む必要があります`;
                if (Y.format === "regex") return `無効な文字列: パターン${Y.pattern}に一致する必要があります`;
                return `無効な${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `無効な数値: ${Z.divisor}の倍数である必要があります`;
            case "unrecognized_keys":
                return `認識されていないキー${Z.keys.length>1?"群":""}: ${EQ(Z.keys,"、")}`;
            case "invalid_key":
                return `${Z.origin}内の無効なキー`;
            case "invalid_union":
                return "無効な入力";
            case "invalid_element":
                return `${Z.origin}内の無効な値`;
            default:
                return "無効な入力"
        }
    }
};
