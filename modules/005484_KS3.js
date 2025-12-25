var KS3 = () => {
    let A = {
        string: {
            unit: "Zeichen",
            verb: "zu haben"
        },
        file: {
            unit: "Bytes",
            verb: "zu haben"
        },
        array: {
            unit: "Elemente",
            verb: "zu haben"
        },
        set: {
            unit: "Elemente",
            verb: "zu haben"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "Zahl";
                case "object": {
                    if (Array.isArray(Z)) return "Array";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "Eingabe",
            email: "E-Mail-Adresse",
            url: "URL",
            emoji: "Emoji",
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
            datetime: "ISO-Datum und -Uhrzeit",
            date: "ISO-Datum",
            time: "ISO-Uhrzeit",
            duration: "ISO-Dauer",
            ipv4: "IPv4-Adresse",
            ipv6: "IPv6-Adresse",
            cidrv4: "IPv4-Bereich",
            cidrv6: "IPv6-Bereich",
            base64: "Base64-codierter String",
            base64url: "Base64-URL-codierter String",
            json_string: "JSON-String",
            e164: "E.164-Nummer",
            jwt: "JWT",
            template_literal: "Eingabe"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Ungültige Eingabe: erwartet ${Z.expected}, erhalten ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Ungültige Eingabe: erwartet ${cB(Z.values[0])}`;
                return `Ungültige Option: erwartet eine von ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Zu groß: erwartet, dass ${Z.origin??"Wert"} ${Y}${Z.maximum.toString()} ${J.unit??"Elemente"} hat`;
                return `Zu groß: erwartet, dass ${Z.origin??"Wert"} ${Y}${Z.maximum.toString()} ist`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Zu klein: erwartet, dass ${Z.origin} ${Y}${Z.minimum.toString()} ${J.unit} hat`;
                return `Zu klein: erwartet, dass ${Z.origin} ${Y}${Z.minimum.toString()} ist`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Ungültiger String: muss mit "${Y.prefix}" beginnen`;
                if (Y.format === "ends_with") return `Ungültiger String: muss mit "${Y.suffix}" enden`;
                if (Y.format === "includes") return `Ungültiger String: muss "${Y.includes}" enthalten`;
                if (Y.format === "regex") return `Ungültiger String: muss dem Muster ${Y.pattern} entsprechen`;
                return `Ungültig: ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Ungültige Zahl: muss ein Vielfaches von ${Z.divisor} sein`;
            case "unrecognized_keys":
                return `${Z.keys.length>1?"Unbekannte Schlüssel":"Unbekannter Schlüssel"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Ungültiger Schlüssel in ${Z.origin}`;
            case "invalid_union":
                return "Ungültige Eingabe";
            case "invalid_element":
                return `Ungültiger Wert in ${Z.origin}`;
            default:
                return "Ungültige Eingabe"
        }
    }
};
