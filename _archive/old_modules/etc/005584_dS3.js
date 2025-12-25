var dS3 = () => {
    let A = {
        string: {
            unit: "символів",
            verb: "матиме"
        },
        file: {
            unit: "байтів",
            verb: "матиме"
        },
        array: {
            unit: "елементів",
            verb: "матиме"
        },
        set: {
            unit: "елементів",
            verb: "матиме"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "число";
                case "object": {
                    if (Array.isArray(Z)) return "масив";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "вхідні дані",
            email: "адреса електронної пошти",
            url: "URL",
            emoji: "емодзі",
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
            datetime: "дата та час ISO",
            date: "дата ISO",
            time: "час ISO",
            duration: "тривалість ISO",
            ipv4: "адреса IPv4",
            ipv6: "адреса IPv6",
            cidrv4: "діапазон IPv4",
            cidrv6: "діапазон IPv6",
            base64: "рядок у кодуванні base64",
            base64url: "рядок у кодуванні base64url",
            json_string: "рядок JSON",
            e164: "номер E.164",
            jwt: "JWT",
            template_literal: "вхідні дані"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Неправильні вхідні дані: очікується ${Z.expected}, отримано ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Неправильні вхідні дані: очікується ${cB(Z.values[0])}`;
                return `Неправильна опція: очікується одне з ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Занадто велике: очікується, що ${Z.origin??"значення"} ${J.verb} ${Y}${Z.maximum.toString()} ${J.unit??"елементів"}`;
                return `Занадто велике: очікується, що ${Z.origin??"значення"} буде ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Занадто мале: очікується, що ${Z.origin} ${J.verb} ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Занадто мале: очікується, що ${Z.origin} буде ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Неправильний рядок: повинен починатися з "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Неправильний рядок: повинен закінчуватися на "${Y.suffix}"`;
                if (Y.format === "includes") return `Неправильний рядок: повинен містити "${Y.includes}"`;
                if (Y.format === "regex") return `Неправильний рядок: повинен відповідати шаблону ${Y.pattern}`;
                return `Неправильний ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Неправильне число: повинно бути кратним ${Z.divisor}`;
            case "unrecognized_keys":
                return `Нерозпізнаний ключ${Z.keys.length>1?"і":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Неправильний ключ у ${Z.origin}`;
            case "invalid_union":
                return "Неправильні вхідні дані";
            case "invalid_element":
                return `Неправильне значення у ${Z.origin}`;
            default:
                return "Неправильні вхідні дані"
        }
    }
};
