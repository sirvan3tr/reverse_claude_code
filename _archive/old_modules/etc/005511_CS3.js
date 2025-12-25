var CS3 = () => {
    let A = {
        string: {
            unit: "merkkiä",
            subject: "merkkijonon"
        },
        file: {
            unit: "tavua",
            subject: "tiedoston"
        },
        array: {
            unit: "alkiota",
            subject: "listan"
        },
        set: {
            unit: "alkiota",
            subject: "joukon"
        },
        number: {
            unit: "",
            subject: "luvun"
        },
        bigint: {
            unit: "",
            subject: "suuren kokonaisluvun"
        },
        int: {
            unit: "",
            subject: "kokonaisluvun"
        },
        date: {
            unit: "",
            subject: "päivämäärän"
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
            regex: "säännöllinen lauseke",
            email: "sähköpostiosoite",
            url: "URL-osoite",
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
            datetime: "ISO-aikaleima",
            date: "ISO-päivämäärä",
            time: "ISO-aika",
            duration: "ISO-kesto",
            ipv4: "IPv4-osoite",
            ipv6: "IPv6-osoite",
            cidrv4: "IPv4-alue",
            cidrv6: "IPv6-alue",
            base64: "base64-koodattu merkkijono",
            base64url: "base64url-koodattu merkkijono",
            json_string: "JSON-merkkijono",
            e164: "E.164-luku",
            jwt: "JWT",
            template_literal: "templaattimerkkijono"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Virheellinen tyyppi: odotettiin ${Z.expected}, oli ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Virheellinen syöte: täytyy olla ${cB(Z.values[0])}`;
                return `Virheellinen valinta: täytyy olla yksi seuraavista: ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Liian suuri: ${J.subject} täytyy olla ${Y}${Z.maximum.toString()} ${J.unit}`.trim();
                return `Liian suuri: arvon täytyy olla ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Liian pieni: ${J.subject} täytyy olla ${Y}${Z.minimum.toString()} ${J.unit}`.trim();
                return `Liian pieni: arvon täytyy olla ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Virheellinen syöte: täytyy alkaa "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Virheellinen syöte: täytyy loppua "${Y.suffix}"`;
                if (Y.format === "includes") return `Virheellinen syöte: täytyy sisältää "${Y.includes}"`;
                if (Y.format === "regex") return `Virheellinen syöte: täytyy vastata säännöllistä lauseketta ${Y.pattern}`;
                return `Virheellinen ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Virheellinen luku: täytyy olla luvun ${Z.divisor} monikerta`;
            case "unrecognized_keys":
                return `${Z.keys.length>1?"Tuntemattomat avaimet":"Tuntematon avain"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return "Virheellinen avain tietueessa";
            case "invalid_union":
                return "Virheellinen unioni";
            case "invalid_element":
                return "Virheellinen arvo joukossa";
            default:
                return "Virheellinen syöte"
        }
    }
};
