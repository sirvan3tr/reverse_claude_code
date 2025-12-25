var bS3 = () => {
    let A = {
        string: {
            unit: "znakov",
            verb: "imeti"
        },
        file: {
            unit: "bajtov",
            verb: "imeti"
        },
        array: {
            unit: "elementov",
            verb: "imeti"
        },
        set: {
            unit: "elementov",
            verb: "imeti"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "število";
                case "object": {
                    if (Array.isArray(Z)) return "tabela";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "vnos",
            email: "e-poštni naslov",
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
            datetime: "ISO datum in čas",
            date: "ISO datum",
            time: "ISO čas",
            duration: "ISO trajanje",
            ipv4: "IPv4 naslov",
            ipv6: "IPv6 naslov",
            cidrv4: "obseg IPv4",
            cidrv6: "obseg IPv6",
            base64: "base64 kodiran niz",
            base64url: "base64url kodiran niz",
            json_string: "JSON niz",
            e164: "E.164 številka",
            jwt: "JWT",
            template_literal: "vnos"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Neveljaven vnos: pričakovano ${Z.expected}, prejeto ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Neveljaven vnos: pričakovano ${cB(Z.values[0])}`;
                return `Neveljavna možnost: pričakovano eno izmed ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Preveliko: pričakovano, da bo ${Z.origin??"vrednost"} imelo ${Y}${Z.maximum.toString()} ${J.unit??"elementov"}`;
                return `Preveliko: pričakovano, da bo ${Z.origin??"vrednost"} ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Premajhno: pričakovano, da bo ${Z.origin} imelo ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Premajhno: pričakovano, da bo ${Z.origin} ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Neveljaven niz: mora se začeti z "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Neveljaven niz: mora se končati z "${Y.suffix}"`;
                if (Y.format === "includes") return `Neveljaven niz: mora vsebovati "${Y.includes}"`;
                if (Y.format === "regex") return `Neveljaven niz: mora ustrezati vzorcu ${Y.pattern}`;
                return `Neveljaven ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Neveljavno število: mora biti večkratnik ${Z.divisor}`;
            case "unrecognized_keys":
                return `Neprepoznan${Z.keys.length>1?"i ključi":" ključ"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Neveljaven ključ v ${Z.origin}`;
            case "invalid_union":
                return "Neveljaven vnos";
            case "invalid_element":
                return `Neveljavna vrednost v ${Z.origin}`;
            default:
                return "Neveljaven vnos"
        }
    }
};
