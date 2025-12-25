var IS3 = () => {
    let A = {
        string: {
            unit: "caràcters",
            verb: "contenir"
        },
        file: {
            unit: "bytes",
            verb: "contenir"
        },
        array: {
            unit: "elements",
            verb: "contenir"
        },
        set: {
            unit: "elements",
            verb: "contenir"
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
            regex: "entrada",
            email: "adreça electrònica",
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
            datetime: "data i hora ISO",
            date: "data ISO",
            time: "hora ISO",
            duration: "durada ISO",
            ipv4: "adreça IPv4",
            ipv6: "adreça IPv6",
            cidrv4: "rang IPv4",
            cidrv6: "rang IPv6",
            base64: "cadena codificada en base64",
            base64url: "cadena codificada en base64url",
            json_string: "cadena JSON",
            e164: "número E.164",
            jwt: "JWT",
            template_literal: "entrada"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Tipus invàlid: s'esperava ${Z.expected}, s'ha rebut ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Valor invàlid: s'esperava ${cB(Z.values[0])}`;
                return `Opció invàlida: s'esperava una de ${EQ(Z.values," o ")}`;
            case "too_big": {
                let Y = Z.inclusive ? "com a màxim" : "menys de",
                    J = Q(Z.origin);
                if (J) return `Massa gran: s'esperava que ${Z.origin??"el valor"} contingués ${Y} ${Z.maximum.toString()} ${J.unit??"elements"}`;
                return `Massa gran: s'esperava que ${Z.origin??"el valor"} fos ${Y} ${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? "com a mínim" : "més de",
                    J = Q(Z.origin);
                if (J) return `Massa petit: s'esperava que ${Z.origin} contingués ${Y} ${Z.minimum.toString()} ${J.unit}`;
                return `Massa petit: s'esperava que ${Z.origin} fos ${Y} ${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Format invàlid: ha de començar amb "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Format invàlid: ha d'acabar amb "${Y.suffix}"`;
                if (Y.format === "includes") return `Format invàlid: ha d'incloure "${Y.includes}"`;
                if (Y.format === "regex") return `Format invàlid: ha de coincidir amb el patró ${Y.pattern}`;
                return `Format invàlid per a ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Número invàlid: ha de ser múltiple de ${Z.divisor}`;
            case "unrecognized_keys":
                return `Clau${Z.keys.length>1?"s":""} no reconeguda${Z.keys.length>1?"s":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Clau invàlida a ${Z.origin}`;
            case "invalid_union":
                return "Entrada invàlida";
            case "invalid_element":
                return `Element invàlid a ${Z.origin}`;
            default:
                return "Entrada invàlida"
        }
    }
};
