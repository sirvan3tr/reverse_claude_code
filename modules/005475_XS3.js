var XS3 = () => {
    let A = {
        string: {
            unit: {
                one: "сімвал",
                few: "сімвалы",
                many: "сімвалаў"
            },
            verb: "мець"
        },
        array: {
            unit: {
                one: "элемент",
                few: "элементы",
                many: "элементаў"
            },
            verb: "мець"
        },
        set: {
            unit: {
                one: "элемент",
                few: "элементы",
                many: "элементаў"
            },
            verb: "мець"
        },
        file: {
            unit: {
                one: "байт",
                few: "байты",
                many: "байтаў"
            },
            verb: "мець"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "лік";
                case "object": {
                    if (Array.isArray(Z)) return "масіў";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "увод",
            email: "email адрас",
            url: "URL",
            emoji: "эмодзі",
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
            datetime: "ISO дата і час",
            date: "ISO дата",
            time: "ISO час",
            duration: "ISO працягласць",
            ipv4: "IPv4 адрас",
            ipv6: "IPv6 адрас",
            cidrv4: "IPv4 дыяпазон",
            cidrv6: "IPv6 дыяпазон",
            base64: "радок у фармаце base64",
            base64url: "радок у фармаце base64url",
            json_string: "JSON радок",
            e164: "нумар E.164",
            jwt: "JWT",
            template_literal: "увод"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Няправільны ўвод: чакаўся ${Z.expected}, атрымана ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Няправільны ўвод: чакалася ${cB(Z.values[0])}`;
                return `Няправільны варыянт: чакаўся адзін з ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) {
                    let X = Number(Z.maximum),
                        I = QpB(X, J.unit.one, J.unit.few, J.unit.many);
                    return `Занадта вялікі: чакалася, што ${Z.origin??"значэнне"} павінна ${J.verb} ${Y}${Z.maximum.toString()} ${I}`
                }
                return `Занадта вялікі: чакалася, што ${Z.origin??"значэнне"} павінна быць ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) {
                    let X = Number(Z.minimum),
                        I = QpB(X, J.unit.one, J.unit.few, J.unit.many);
                    return `Занадта малы: чакалася, што ${Z.origin} павінна ${J.verb} ${Y}${Z.minimum.toString()} ${I}`
                }
                return `Занадта малы: чакалася, што ${Z.origin} павінна быць ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Няправільны радок: павінен пачынацца з "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Няправільны радок: павінен заканчвацца на "${Y.suffix}"`;
                if (Y.format === "includes") return `Няправільны радок: павінен змяшчаць "${Y.includes}"`;
                if (Y.format === "regex") return `Няправільны радок: павінен адпавядаць шаблону ${Y.pattern}`;
                return `Няправільны ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Няправільны лік: павінен быць кратным ${Z.divisor}`;
            case "unrecognized_keys":
                return `Нераспазнаны ${Z.keys.length>1?"ключы":"ключ"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Няправільны ключ у ${Z.origin}`;
            case "invalid_union":
                return "Няправільны ўвод";
            case "invalid_element":
                return `Няправільнае значэнне ў ${Z.origin}`;
            default:
                return "Няправільны ўвод"
        }
    }
};
