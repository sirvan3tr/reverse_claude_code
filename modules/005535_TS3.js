var TS3 = () => {
    let A = {
        string: {
            unit: "tekens"
        },
        file: {
            unit: "bytes"
        },
        array: {
            unit: "elementen"
        },
        set: {
            unit: "elementen"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "getal";
                case "object": {
                    if (Array.isArray(Z)) return "array";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "invoer",
            email: "emailadres",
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
            datetime: "ISO datum en tijd",
            date: "ISO datum",
            time: "ISO tijd",
            duration: "ISO duur",
            ipv4: "IPv4-adres",
            ipv6: "IPv6-adres",
            cidrv4: "IPv4-bereik",
            cidrv6: "IPv6-bereik",
            base64: "base64-gecodeerde tekst",
            base64url: "base64 URL-gecodeerde tekst",
            json_string: "JSON string",
            e164: "E.164-nummer",
            jwt: "JWT",
            template_literal: "invoer"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Ongeldige invoer: verwacht ${Z.expected}, ontving ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Ongeldige invoer: verwacht ${cB(Z.values[0])}`;
                return `Ongeldige optie: verwacht één van ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Te lang: verwacht dat ${Z.origin??"waarde"} ${Y}${Z.maximum.toString()} ${J.unit??"elementen"} bevat`;
                return `Te lang: verwacht dat ${Z.origin??"waarde"} ${Y}${Z.maximum.toString()} is`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Te kort: verwacht dat ${Z.origin} ${Y}${Z.minimum.toString()} ${J.unit} bevat`;
                return `Te kort: verwacht dat ${Z.origin} ${Y}${Z.minimum.toString()} is`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Ongeldige tekst: moet met "${Y.prefix}" beginnen`;
                if (Y.format === "ends_with") return `Ongeldige tekst: moet op "${Y.suffix}" eindigen`;
                if (Y.format === "includes") return `Ongeldige tekst: moet "${Y.includes}" bevatten`;
                if (Y.format === "regex") return `Ongeldige tekst: moet overeenkomen met patroon ${Y.pattern}`;
                return `Ongeldig: ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Ongeldig getal: moet een veelvoud van ${Z.divisor} zijn`;
            case "unrecognized_keys":
                return `Onbekende key${Z.keys.length>1?"s":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Ongeldige key in ${Z.origin}`;
            case "invalid_union":
                return "Ongeldige invoer";
            case "invalid_element":
                return `Ongeldige waarde in ${Z.origin}`;
            default:
                return "Ongeldige invoer"
        }
    }
};
