var SS3 = () => {
    let A = {
        string: {
            unit: "harf",
            verb: "olmalıdır"
        },
        file: {
            unit: "bayt",
            verb: "olmalıdır"
        },
        array: {
            unit: "unsur",
            verb: "olmalıdır"
        },
        set: {
            unit: "unsur",
            verb: "olmalıdır"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "numara";
                case "object": {
                    if (Array.isArray(Z)) return "saf";
                    if (Z === null) return "gayb";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "giren",
            email: "epostagâh",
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
            datetime: "ISO hengâmı",
            date: "ISO tarihi",
            time: "ISO zamanı",
            duration: "ISO müddeti",
            ipv4: "IPv4 nişânı",
            ipv6: "IPv6 nişânı",
            cidrv4: "IPv4 menzili",
            cidrv6: "IPv6 menzili",
            base64: "base64-şifreli metin",
            base64url: "base64url-şifreli metin",
            json_string: "JSON metin",
            e164: "E.164 sayısı",
            jwt: "JWT",
            template_literal: "giren"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Fâsit giren: umulan ${Z.expected}, alınan ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Fâsit giren: umulan ${cB(Z.values[0])}`;
                return `Fâsit tercih: mûteberler ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Fazla büyük: ${Z.origin??"value"}, ${Y}${Z.maximum.toString()} ${J.unit??"elements"} sahip olmalıydı.`;
                return `Fazla büyük: ${Z.origin??"value"}, ${Y}${Z.maximum.toString()} olmalıydı.`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Fazla küçük: ${Z.origin}, ${Y}${Z.minimum.toString()} ${J.unit} sahip olmalıydı.`;
                return `Fazla küçük: ${Z.origin}, ${Y}${Z.minimum.toString()} olmalıydı.`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Fâsit metin: "${Y.prefix}" ile başlamalı.`;
                if (Y.format === "ends_with") return `Fâsit metin: "${Y.suffix}" ile bitmeli.`;
                if (Y.format === "includes") return `Fâsit metin: "${Y.includes}" ihtivâ etmeli.`;
                if (Y.format === "regex") return `Fâsit metin: ${Y.pattern} nakşına uymalı.`;
                return `Fâsit ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Fâsit sayı: ${Z.divisor} katı olmalıydı.`;
            case "unrecognized_keys":
                return `Tanınmayan anahtar ${Z.keys.length>1?"s":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `${Z.origin} için tanınmayan anahtar var.`;
            case "invalid_union":
                return "Giren tanınamadı.";
            case "invalid_element":
                return `${Z.origin} için tanınmayan kıymet var.`;
            default:
                return "Kıymet tanınamadı."
        }
    }
};
