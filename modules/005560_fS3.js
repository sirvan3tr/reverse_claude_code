var fS3 = () => {
    let A = {
        string: {
            unit: "tecken",
            verb: "att ha"
        },
        file: {
            unit: "bytes",
            verb: "att ha"
        },
        array: {
            unit: "objekt",
            verb: "att innehålla"
        },
        set: {
            unit: "objekt",
            verb: "att innehålla"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "antal";
                case "object": {
                    if (Array.isArray(Z)) return "lista";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "reguljärt uttryck",
            email: "e-postadress",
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
            datetime: "ISO-datum och tid",
            date: "ISO-datum",
            time: "ISO-tid",
            duration: "ISO-varaktighet",
            ipv4: "IPv4-intervall",
            ipv6: "IPv6-intervall",
            cidrv4: "IPv4-spektrum",
            cidrv6: "IPv6-spektrum",
            base64: "base64-kodad sträng",
            base64url: "base64url-kodad sträng",
            json_string: "JSON-sträng",
            e164: "E.164-nummer",
            jwt: "JWT",
            template_literal: "mall-literal"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Ogiltig inmatning: förväntat ${Z.expected}, fick ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Ogiltig inmatning: förväntat ${cB(Z.values[0])}`;
                return `Ogiltigt val: förväntade en av ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `För stor(t): förväntade ${Z.origin??"värdet"} att ha ${Y}${Z.maximum.toString()} ${J.unit??"element"}`;
                return `För stor(t): förväntat ${Z.origin??"värdet"} att ha ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `För lite(t): förväntade ${Z.origin??"värdet"} att ha ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `För lite(t): förväntade ${Z.origin??"värdet"} att ha ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Ogiltig sträng: måste börja med "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Ogiltig sträng: måste sluta med "${Y.suffix}"`;
                if (Y.format === "includes") return `Ogiltig sträng: måste innehålla "${Y.includes}"`;
                if (Y.format === "regex") return `Ogiltig sträng: måste matcha mönstret "${Y.pattern}"`;
                return `Ogiltig(t) ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Ogiltigt tal: måste vara en multipel av ${Z.divisor}`;
            case "unrecognized_keys":
                return `${Z.keys.length>1?"Okända nycklar":"Okänd nyckel"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Ogiltig nyckel i ${Z.origin??"värdet"}`;
            case "invalid_union":
                return "Ogiltig input";
            case "invalid_element":
                return `Ogiltigt värde i ${Z.origin??"värdet"}`;
            default:
                return "Ogiltig input"
        }
    }
};
