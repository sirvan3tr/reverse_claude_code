var JS3 = () => {
    let A = {
        string: {
            unit: "simvol",
            verb: "olmalıdır"
        },
        file: {
            unit: "bayt",
            verb: "olmalıdır"
        },
        array: {
            unit: "element",
            verb: "olmalıdır"
        },
        set: {
            unit: "element",
            verb: "olmalıdır"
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
            regex: "input",
            email: "email address",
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
            datetime: "ISO datetime",
            date: "ISO date",
            time: "ISO time",
            duration: "ISO duration",
            ipv4: "IPv4 address",
            ipv6: "IPv6 address",
            cidrv4: "IPv4 range",
            cidrv6: "IPv6 range",
            base64: "base64-encoded string",
            base64url: "base64url-encoded string",
            json_string: "JSON string",
            e164: "E.164 number",
            jwt: "JWT",
            template_literal: "input"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Yanlış dəyər: gözlənilən ${Z.expected}, daxil olan ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Yanlış dəyər: gözlənilən ${cB(Z.values[0])}`;
                return `Yanlış seçim: aşağıdakılardan biri olmalıdır: ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Çox böyük: gözlənilən ${Z.origin??"dəyər"} ${Y}${Z.maximum.toString()} ${J.unit??"element"}`;
                return `Çox böyük: gözlənilən ${Z.origin??"dəyər"} ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Çox kiçik: gözlənilən ${Z.origin} ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Çox kiçik: gözlənilən ${Z.origin} ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Yanlış mətn: "${Y.prefix}" ilə başlamalıdır`;
                if (Y.format === "ends_with") return `Yanlış mətn: "${Y.suffix}" ilə bitməlidir`;
                if (Y.format === "includes") return `Yanlış mətn: "${Y.includes}" daxil olmalıdır`;
                if (Y.format === "regex") return `Yanlış mətn: ${Y.pattern} şablonuna uyğun olmalıdır`;
                return `Yanlış ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Yanlış ədəd: ${Z.divisor} ilə bölünə bilən olmalıdır`;
            case "unrecognized_keys":
                return `Tanınmayan açar${Z.keys.length>1?"lar":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `${Z.origin} daxilində yanlış açar`;
            case "invalid_union":
                return "Yanlış dəyər";
            case "invalid_element":
                return `${Z.origin} daxilində yanlış dəyər`;
            default:
                return "Yanlış dəyər"
        }
    }
};
