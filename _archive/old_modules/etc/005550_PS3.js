var PS3 = () => {
    let A = {
        string: {
            unit: "tegn",
            verb: "å ha"
        },
        file: {
            unit: "bytes",
            verb: "å ha"
        },
        array: {
            unit: "elementer",
            verb: "å inneholde"
        },
        set: {
            unit: "elementer",
            verb: "å inneholde"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "tall";
                case "object": {
                    if (Array.isArray(Z)) return "liste";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "input",
            email: "e-postadresse",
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
            datetime: "ISO dato- og klokkeslett",
            date: "ISO-dato",
            time: "ISO-klokkeslett",
            duration: "ISO-varighet",
            ipv4: "IPv4-område",
            ipv6: "IPv6-område",
            cidrv4: "IPv4-spekter",
            cidrv6: "IPv6-spekter",
            base64: "base64-enkodet streng",
            base64url: "base64url-enkodet streng",
            json_string: "JSON-streng",
            e164: "E.164-nummer",
            jwt: "JWT",
            template_literal: "input"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Ugyldig input: forventet ${Z.expected}, fikk ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Ugyldig verdi: forventet ${cB(Z.values[0])}`;
                return `Ugyldig valg: forventet en av ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `For stor(t): forventet ${Z.origin??"value"} til å ha ${Y}${Z.maximum.toString()} ${J.unit??"elementer"}`;
                return `For stor(t): forventet ${Z.origin??"value"} til å ha ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `For lite(n): forventet ${Z.origin} til å ha ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `For lite(n): forventet ${Z.origin} til å ha ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Ugyldig streng: må starte med "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Ugyldig streng: må ende med "${Y.suffix}"`;
                if (Y.format === "includes") return `Ugyldig streng: må inneholde "${Y.includes}"`;
                if (Y.format === "regex") return `Ugyldig streng: må matche mønsteret ${Y.pattern}`;
                return `Ugyldig ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Ugyldig tall: må være et multiplum av ${Z.divisor}`;
            case "unrecognized_keys":
                return `${Z.keys.length>1?"Ukjente nøkler":"Ukjent nøkkel"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Ugyldig nøkkel i ${Z.origin}`;
            case "invalid_union":
                return "Ugyldig input";
            case "invalid_element":
                return `Ugyldig verdi i ${Z.origin}`;
            default:
                return "Ugyldig input"
        }
    }
};
