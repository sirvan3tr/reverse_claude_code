var _S3 = () => {
    let A = {
        string: {
            unit: "знаци",
            verb: "да имаат"
        },
        file: {
            unit: "бајти",
            verb: "да имаат"
        },
        array: {
            unit: "ставки",
            verb: "да имаат"
        },
        set: {
            unit: "ставки",
            verb: "да имаат"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "број";
                case "object": {
                    if (Array.isArray(Z)) return "низа";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "внес",
            email: "адреса на е-пошта",
            url: "URL",
            emoji: "емоџи",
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
            datetime: "ISO датум и време",
            date: "ISO датум",
            time: "ISO време",
            duration: "ISO времетраење",
            ipv4: "IPv4 адреса",
            ipv6: "IPv6 адреса",
            cidrv4: "IPv4 опсег",
            cidrv6: "IPv6 опсег",
            base64: "base64-енкодирана низа",
            base64url: "base64url-енкодирана низа",
            json_string: "JSON низа",
            e164: "E.164 број",
            jwt: "JWT",
            template_literal: "внес"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Грешен внес: се очекува ${Z.expected}, примено ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Invalid input: expected ${cB(Z.values[0])}`;
                return `Грешана опција: се очекува една ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Премногу голем: се очекува ${Z.origin??"вредноста"} да има ${Y}${Z.maximum.toString()} ${J.unit??"елементи"}`;
                return `Премногу голем: се очекува ${Z.origin??"вредноста"} да биде ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Премногу мал: се очекува ${Z.origin} да има ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Премногу мал: се очекува ${Z.origin} да биде ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Неважечка низа: мора да започнува со "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Неважечка низа: мора да завршува со "${Y.suffix}"`;
                if (Y.format === "includes") return `Неважечка низа: мора да вклучува "${Y.includes}"`;
                if (Y.format === "regex") return `Неважечка низа: мора да одгоара на патернот ${Y.pattern}`;
                return `Invalid ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Грешен број: мора да биде делив со ${Z.divisor}`;
            case "unrecognized_keys":
                return `${Z.keys.length>1?"Непрепознаени клучеви":"Непрепознаен клуч"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Грешен клуч во ${Z.origin}`;
            case "invalid_union":
                return "Грешен внес";
            case "invalid_element":
                return `Грешна вредност во ${Z.origin}`;
            default:
                return "Грешен внес"
        }
    }
};
