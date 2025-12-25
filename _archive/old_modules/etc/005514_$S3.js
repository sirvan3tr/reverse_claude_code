var $S3 = () => {
    let A = {
        string: {
            unit: "caractères",
            verb: "avoir"
        },
        file: {
            unit: "octets",
            verb: "avoir"
        },
        array: {
            unit: "éléments",
            verb: "avoir"
        },
        set: {
            unit: "éléments",
            verb: "avoir"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "nombre";
                case "object": {
                    if (Array.isArray(Z)) return "tableau";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "entrée",
            email: "adresse e-mail",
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
            datetime: "date et heure ISO",
            date: "date ISO",
            time: "heure ISO",
            duration: "durée ISO",
            ipv4: "adresse IPv4",
            ipv6: "adresse IPv6",
            cidrv4: "plage IPv4",
            cidrv6: "plage IPv6",
            base64: "chaîne encodée en base64",
            base64url: "chaîne encodée en base64url",
            json_string: "chaîne JSON",
            e164: "numéro E.164",
            jwt: "JWT",
            template_literal: "entrée"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Entrée invalide : ${Z.expected} attendu, ${B(Z.input)} reçu`;
            case "invalid_value":
                if (Z.values.length === 1) return `Entrée invalide : ${cB(Z.values[0])} attendu`;
                return `Option invalide : une valeur parmi ${EQ(Z.values,"|")} attendue`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Trop grand : ${Z.origin??"valeur"} doit ${J.verb} ${Y}${Z.maximum.toString()} ${J.unit??"élément(s)"}`;
                return `Trop grand : ${Z.origin??"valeur"} doit être ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Trop petit : ${Z.origin} doit ${J.verb} ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Trop petit : ${Z.origin} doit être ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Chaîne invalide : doit commencer par "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Chaîne invalide : doit se terminer par "${Y.suffix}"`;
                if (Y.format === "includes") return `Chaîne invalide : doit inclure "${Y.includes}"`;
                if (Y.format === "regex") return `Chaîne invalide : doit correspondre au modèle ${Y.pattern}`;
                return `${G[Y.format]??Z.format} invalide`
            }
            case "not_multiple_of":
                return `Nombre invalide : doit être un multiple de ${Z.divisor}`;
            case "unrecognized_keys":
                return `Clé${Z.keys.length>1?"s":""} non reconnue${Z.keys.length>1?"s":""} : ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Clé invalide dans ${Z.origin}`;
            case "invalid_union":
                return "Entrée invalide";
            case "invalid_element":
                return `Valeur invalide dans ${Z.origin}`;
            default:
                return "Entrée invalide"
        }
    }
};
