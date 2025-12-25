var WS3 = () => {
    let A = {
        string: {
            unit: "znaků",
            verb: "mít"
        },
        file: {
            unit: "bajtů",
            verb: "mít"
        },
        array: {
            unit: "prvků",
            verb: "mít"
        },
        set: {
            unit: "prvků",
            verb: "mít"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "číslo";
                case "string":
                    return "řetězec";
                case "boolean":
                    return "boolean";
                case "bigint":
                    return "bigint";
                case "function":
                    return "funkce";
                case "symbol":
                    return "symbol";
                case "undefined":
                    return "undefined";
                case "object": {
                    if (Array.isArray(Z)) return "pole";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "regulární výraz",
            email: "e-mailová adresa",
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
            datetime: "datum a čas ve formátu ISO",
            date: "datum ve formátu ISO",
            time: "čas ve formátu ISO",
            duration: "doba trvání ISO",
            ipv4: "IPv4 adresa",
            ipv6: "IPv6 adresa",
            cidrv4: "rozsah IPv4",
            cidrv6: "rozsah IPv6",
            base64: "řetězec zakódovaný ve formátu base64",
            base64url: "řetězec zakódovaný ve formátu base64url",
            json_string: "řetězec ve formátu JSON",
            e164: "číslo E.164",
            jwt: "JWT",
            template_literal: "vstup"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Neplatný vstup: očekáváno ${Z.expected}, obdrženo ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Neplatný vstup: očekáváno ${cB(Z.values[0])}`;
                return `Neplatná možnost: očekávána jedna z hodnot ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Hodnota je příliš velká: ${Z.origin??"hodnota"} musí mít ${Y}${Z.maximum.toString()} ${J.unit??"prvků"}`;
                return `Hodnota je příliš velká: ${Z.origin??"hodnota"} musí být ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Hodnota je příliš malá: ${Z.origin??"hodnota"} musí mít ${Y}${Z.minimum.toString()} ${J.unit??"prvků"}`;
                return `Hodnota je příliš malá: ${Z.origin??"hodnota"} musí být ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Neplatný řetězec: musí začínat na "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Neplatný řetězec: musí končit na "${Y.suffix}"`;
                if (Y.format === "includes") return `Neplatný řetězec: musí obsahovat "${Y.includes}"`;
                if (Y.format === "regex") return `Neplatný řetězec: musí odpovídat vzoru ${Y.pattern}`;
                return `Neplatný formát ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Neplatné číslo: musí být násobkem ${Z.divisor}`;
            case "unrecognized_keys":
                return `Neznámé klíče: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Neplatný klíč v ${Z.origin}`;
            case "invalid_union":
                return "Neplatný vstup";
            case "invalid_element":
                return `Neplatná hodnota v ${Z.origin}`;
            default:
                return "Neplatný vstup"
        }
    }
};
