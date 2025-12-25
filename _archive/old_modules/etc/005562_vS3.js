var vS3 = () => {
    let A = {
        string: {
            unit: "caracteres",
            verb: "ter"
        },
        file: {
            unit: "bytes",
            verb: "ter"
        },
        array: {
            unit: "itens",
            verb: "ter"
        },
        set: {
            unit: "itens",
            verb: "ter"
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
                    if (Array.isArray(Z)) return "array";
                    if (Z === null) return "nulo";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "padrão",
            email: "endereço de e-mail",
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
            datetime: "data e hora ISO",
            date: "data ISO",
            time: "hora ISO",
            duration: "duração ISO",
            ipv4: "endereço IPv4",
            ipv6: "endereço IPv6",
            cidrv4: "faixa de IPv4",
            cidrv6: "faixa de IPv6",
            base64: "texto codificado em base64",
            base64url: "URL codificada em base64",
            json_string: "texto JSON",
            e164: "número E.164",
            jwt: "JWT",
            template_literal: "entrada"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Tipo inválido: esperado ${Z.expected}, recebido ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Entrada inválida: esperado ${cB(Z.values[0])}`;
                return `Opção inválida: esperada uma das ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Muito grande: esperado que ${Z.origin??"valor"} tivesse ${Y}${Z.maximum.toString()} ${J.unit??"elementos"}`;
                return `Muito grande: esperado que ${Z.origin??"valor"} fosse ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Muito pequeno: esperado que ${Z.origin} tivesse ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Muito pequeno: esperado que ${Z.origin} fosse ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Texto inválido: deve começar com "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Texto inválido: deve terminar com "${Y.suffix}"`;
                if (Y.format === "includes") return `Texto inválido: deve incluir "${Y.includes}"`;
                if (Y.format === "regex") return `Texto inválido: deve corresponder ao padrão ${Y.pattern}`;
                return `${G[Y.format]??Z.format} inválido`
            }
            case "not_multiple_of":
                return `Número inválido: deve ser múltiplo de ${Z.divisor}`;
            case "unrecognized_keys":
                return `Chave${Z.keys.length>1?"s":""} desconhecida${Z.keys.length>1?"s":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Chave inválida em ${Z.origin}`;
            case "invalid_union":
                return "Entrada inválida";
            case "invalid_element":
                return `Valor inválido em ${Z.origin}`;
            default:
                return "Campo inválido"
        }
    }
};
