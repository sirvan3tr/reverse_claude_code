var LS3 = () => {
    let A = {
        string: {
            unit: "caratteri",
            verb: "avere"
        },
        file: {
            unit: "byte",
            verb: "avere"
        },
        array: {
            unit: "elementi",
            verb: "avere"
        },
        set: {
            unit: "elementi",
            verb: "avere"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "numero";
                case "object": {
                    if (Array.isArray(Z)) return "vettore";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "input",
            email: "indirizzo email",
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
            datetime: "data e ora ISO",
            date: "data ISO",
            time: "ora ISO",
            duration: "durata ISO",
            ipv4: "indirizzo IPv4",
            ipv6: "indirizzo IPv6",
            cidrv4: "intervallo IPv4",
            cidrv6: "intervallo IPv6",
            base64: "stringa codificata in base64",
            base64url: "URL codificata in base64",
            json_string: "stringa JSON",
            e164: "numero E.164",
            jwt: "JWT",
            template_literal: "input"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Input non valido: atteso ${Z.expected}, ricevuto ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Input non valido: atteso ${cB(Z.values[0])}`;
                return `Opzione non valida: atteso uno tra ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Troppo grande: ${Z.origin??"valore"} deve avere ${Y}${Z.maximum.toString()} ${J.unit??"elementi"}`;
                return `Troppo grande: ${Z.origin??"valore"} deve essere ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Troppo piccolo: ${Z.origin} deve avere ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Troppo piccolo: ${Z.origin} deve essere ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Stringa non valida: deve iniziare con "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Stringa non valida: deve terminare con "${Y.suffix}"`;
                if (Y.format === "includes") return `Stringa non valida: deve includere "${Y.includes}"`;
                if (Y.format === "regex") return `Stringa non valida: deve corrispondere al pattern ${Y.pattern}`;
                return `Invalid ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Numero non valido: deve essere un multiplo di ${Z.divisor}`;
            case "unrecognized_keys":
                return `Chiav${Z.keys.length>1?"i":"e"} non riconosciut${Z.keys.length>1?"e":"a"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Chiave non valida in ${Z.origin}`;
            case "invalid_union":
                return "Input non valido";
            case "invalid_element":
                return `Valore non valido in ${Z.origin}`;
            default:
                return "Input non valido"
        }
    }
};
