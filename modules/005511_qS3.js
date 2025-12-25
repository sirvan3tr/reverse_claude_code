var qS3 = () => {
    let A = {
        string: {
            unit: "karakter",
            verb: "legyen"
        },
        file: {
            unit: "byte",
            verb: "legyen"
        },
        array: {
            unit: "elem",
            verb: "legyen"
        },
        set: {
            unit: "elem",
            verb: "legyen"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "szám";
                case "object": {
                    if (Array.isArray(Z)) return "tömb";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "bemenet",
            email: "email cím",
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
            datetime: "ISO időbélyeg",
            date: "ISO dátum",
            time: "ISO idő",
            duration: "ISO időintervallum",
            ipv4: "IPv4 cím",
            ipv6: "IPv6 cím",
            cidrv4: "IPv4 tartomány",
            cidrv6: "IPv6 tartomány",
            base64: "base64-kódolt string",
            base64url: "base64url-kódolt string",
            json_string: "JSON string",
            e164: "E.164 szám",
            jwt: "JWT",
            template_literal: "bemenet"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Érvénytelen bemenet: a várt érték ${Z.expected}, a kapott érték ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Érvénytelen bemenet: a várt érték ${cB(Z.values[0])}`;
                return `Érvénytelen opció: valamelyik érték várt ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Túl nagy: ${Z.origin??"érték"} mérete túl nagy ${Y}${Z.maximum.toString()} ${J.unit??"elem"}`;
                return `Túl nagy: a bemeneti érték ${Z.origin??"érték"} túl nagy: ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Túl kicsi: a bemeneti érték ${Z.origin} mérete túl kicsi ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Túl kicsi: a bemeneti érték ${Z.origin} túl kicsi ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Érvénytelen string: "${Y.prefix}" értékkel kell kezdődnie`;
                if (Y.format === "ends_with") return `Érvénytelen string: "${Y.suffix}" értékkel kell végződnie`;
                if (Y.format === "includes") return `Érvénytelen string: "${Y.includes}" értéket kell tartalmaznia`;
                if (Y.format === "regex") return `Érvénytelen string: ${Y.pattern} mintának kell megfelelnie`;
                return `Érvénytelen ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Érvénytelen szám: ${Z.divisor} többszörösének kell lennie`;
            case "unrecognized_keys":
                return `Ismeretlen kulcs${Z.keys.length>1?"s":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Érvénytelen kulcs ${Z.origin}`;
            case "invalid_union":
                return "Érvénytelen bemenet";
            case "invalid_element":
                return `Érvénytelen érték: ${Z.origin}`;
            default:
                return "Érvénytelen bemenet"
        }
    }
};
