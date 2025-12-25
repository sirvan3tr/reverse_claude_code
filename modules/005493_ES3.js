var ES3 = () => {
    let A = {
        string: {
            unit: "caracteres",
            verb: "tener"
        },
        file: {
            unit: "bytes",
            verb: "tener"
        },
        array: {
            unit: "elementos",
            verb: "tener"
        },
        set: {
            unit: "elementos",
            verb: "tener"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "número";
                case "object": {
                    if (Array.isArray(Z)) return "arreglo";
                    if (Z === null) return "nulo";
                    if (Object.getPrototypeOf(Z) !== Object.prototype) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "entrada",
            email: "dirección de correo electrónico",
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
            datetime: "fecha y hora ISO",
            date: "fecha ISO",
            time: "hora ISO",
            duration: "duración ISO",
            ipv4: "dirección IPv4",
            ipv6: "dirección IPv6",
            cidrv4: "rango IPv4",
            cidrv6: "rango IPv6",
            base64: "cadena codificada en base64",
            base64url: "URL codificada en base64",
            json_string: "cadena JSON",
            e164: "número E.164",
            jwt: "JWT",
            template_literal: "entrada"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Entrada inválida: se esperaba ${Z.expected}, recibido ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Entrada inválida: se esperaba ${cB(Z.values[0])}`;
                return `Opción inválida: se esperaba una de ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Demasiado grande: se esperaba que ${Z.origin??"valor"} tuviera ${Y}${Z.maximum.toString()} ${J.unit??"elementos"}`;
                return `Demasiado grande: se esperaba que ${Z.origin??"valor"} fuera ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Demasiado pequeño: se esperaba que ${Z.origin} tuviera ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Demasiado pequeño: se esperaba que ${Z.origin} fuera ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Cadena inválida: debe comenzar con "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Cadena inválida: debe terminar en "${Y.suffix}"`;
                if (Y.format === "includes") return `Cadena inválida: debe incluir "${Y.includes}"`;
                if (Y.format === "regex") return `Cadena inválida: debe coincidir con el patrón ${Y.pattern}`;
                return `Inválido ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Número inválido: debe ser múltiplo de ${Z.divisor}`;
            case "unrecognized_keys":
                return `Llave${Z.keys.length>1?"s":""} desconocida${Z.keys.length>1?"s":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Llave inválida en ${Z.origin}`;
            case "invalid_union":
                return "Entrada inválida";
            case "invalid_element":
                return `Valor inválido en ${Z.origin}`;
            default:
                return "Entrada inválida"
        }
    }
};
