var DS3 = (A) => {
        let Q = typeof A;
        switch (Q) {
            case "number":
                return Number.isNaN(A) ? "NaN" : "nombro";
            case "object": {
                if (Array.isArray(A)) return "tabelo";
                if (A === null) return "senvalora";
                if (Object.getPrototypeOf(A) !== Object.prototype && A.constructor) return A.constructor.name
            }
        }
        return Q
    },
    FS3 = () => {
        let A = {
            string: {
                unit: "karaktrojn",
                verb: "havi"
            },
            file: {
                unit: "bajtojn",
                verb: "havi"
            },
            array: {
                unit: "elementojn",
                verb: "havi"
            },
            set: {
                unit: "elementojn",
                verb: "havi"
            }
        };

        function Q(G) {
            return A[G] ?? null
        }
        let B = {
            regex: "enigo",
            email: "retadreso",
            url: "URL",
            emoji: "emoĝio",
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
            datetime: "ISO-datotempo",
            date: "ISO-dato",
            time: "ISO-tempo",
            duration: "ISO-daŭro",
            ipv4: "IPv4-adreso",
            ipv6: "IPv6-adreso",
            cidrv4: "IPv4-rango",
            cidrv6: "IPv6-rango",
            base64: "64-ume kodita karaktraro",
            base64url: "URL-64-ume kodita karaktraro",
            json_string: "JSON-karaktraro",
            e164: "E.164-nombro",
            jwt: "JWT",
            template_literal: "enigo"
        };
        return (G) => {
            switch (G.code) {
                case "invalid_type":
                    return `Nevalida enigo: atendiĝis ${G.expected}, riceviĝis ${DS3(G.input)}`;
                case "invalid_value":
                    if (G.values.length === 1) return `Nevalida enigo: atendiĝis ${cB(G.values[0])}`;
                    return `Nevalida opcio: atendiĝis unu el ${EQ(G.values,"|")}`;
                case "too_big": {
                    let Z = G.inclusive ? "<=" : "<",
                        Y = Q(G.origin);
                    if (Y) return `Tro granda: atendiĝis ke ${G.origin??"valoro"} havu ${Z}${G.maximum.toString()} ${Y.unit??"elementojn"}`;
                    return `Tro granda: atendiĝis ke ${G.origin??"valoro"} havu ${Z}${G.maximum.toString()}`
                }
                case "too_small": {
                    let Z = G.inclusive ? ">=" : ">",
                        Y = Q(G.origin);
                    if (Y) return `Tro malgranda: atendiĝis ke ${G.origin} havu ${Z}${G.minimum.toString()} ${Y.unit}`;
                    return `Tro malgranda: atendiĝis ke ${G.origin} estu ${Z}${G.minimum.toString()}`
                }
                case "invalid_format": {
                    let Z = G;
                    if (Z.format === "starts_with") return `Nevalida karaktraro: devas komenciĝi per "${Z.prefix}"`;
                    if (Z.format === "ends_with") return `Nevalida karaktraro: devas finiĝi per "${Z.suffix}"`;
                    if (Z.format === "includes") return `Nevalida karaktraro: devas inkluzivi "${Z.includes}"`;
                    if (Z.format === "regex") return `Nevalida karaktraro: devas kongrui kun la modelo ${Z.pattern}`;
                    return `Nevalida ${B[Z.format]??G.format}`
                }
                case "not_multiple_of":
                    return `Nevalida nombro: devas esti oblo de ${G.divisor}`;
                case "unrecognized_keys":
                    return `Nekonata${G.keys.length>1?"j":""} ŝlosilo${G.keys.length>1?"j":""}: ${EQ(G.keys,", ")}`;
                case "invalid_key":
                    return `Nevalida ŝlosilo en ${G.origin}`;
                case "invalid_union":
                    return "Nevalida enigo";
                case "invalid_element":
                    return `Nevalida valoro en ${G.origin}`;
                default:
                    return "Nevalida enigo"
            }
        }
    };
