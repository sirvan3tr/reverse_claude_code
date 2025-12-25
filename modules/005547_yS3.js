var yS3 = () => {
    let A = {
        string: {
            unit: "znaków",
            verb: "mieć"
        },
        file: {
            unit: "bajtów",
            verb: "mieć"
        },
        array: {
            unit: "elementów",
            verb: "mieć"
        },
        set: {
            unit: "elementów",
            verb: "mieć"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "liczba";
                case "object": {
                    if (Array.isArray(Z)) return "tablica";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "wyrażenie",
            email: "adres email",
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
            datetime: "data i godzina w formacie ISO",
            date: "data w formacie ISO",
            time: "godzina w formacie ISO",
            duration: "czas trwania ISO",
            ipv4: "adres IPv4",
            ipv6: "adres IPv6",
            cidrv4: "zakres IPv4",
            cidrv6: "zakres IPv6",
            base64: "ciąg znaków zakodowany w formacie base64",
            base64url: "ciąg znaków zakodowany w formacie base64url",
            json_string: "ciąg znaków w formacie JSON",
            e164: "liczba E.164",
            jwt: "JWT",
            template_literal: "wejście"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Nieprawidłowe dane wejściowe: oczekiwano ${Z.expected}, otrzymano ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Nieprawidłowe dane wejściowe: oczekiwano ${cB(Z.values[0])}`;
                return `Nieprawidłowa opcja: oczekiwano jednej z wartości ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Za duża wartość: oczekiwano, że ${Z.origin??"wartość"} będzie mieć ${Y}${Z.maximum.toString()} ${J.unit??"elementów"}`;
                return `Zbyt duż(y/a/e): oczekiwano, że ${Z.origin??"wartość"} będzie wynosić ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Za mała wartość: oczekiwano, że ${Z.origin??"wartość"} będzie mieć ${Y}${Z.minimum.toString()} ${J.unit??"elementów"}`;
                return `Zbyt mał(y/a/e): oczekiwano, że ${Z.origin??"wartość"} będzie wynosić ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Nieprawidłowy ciąg znaków: musi zaczynać się od "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Nieprawidłowy ciąg znaków: musi kończyć się na "${Y.suffix}"`;
                if (Y.format === "includes") return `Nieprawidłowy ciąg znaków: musi zawierać "${Y.includes}"`;
                if (Y.format === "regex") return `Nieprawidłowy ciąg znaków: musi odpowiadać wzorcowi ${Y.pattern}`;
                return `Nieprawidłow(y/a/e) ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Nieprawidłowa liczba: musi być wielokrotnością ${Z.divisor}`;
            case "unrecognized_keys":
                return `Nierozpoznane klucze${Z.keys.length>1?"s":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Nieprawidłowy klucz w ${Z.origin}`;
            case "invalid_union":
                return "Nieprawidłowe dane wejściowe";
            case "invalid_element":
                return `Nieprawidłowa wartość w ${Z.origin}`;
            default:
                return "Nieprawidłowe dane wejściowe"
        }
    }
};
