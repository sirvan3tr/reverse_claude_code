var kS3 = () => {
    let A = {
        string: {
            unit: {
                one: "символ",
                few: "символа",
                many: "символов"
            },
            verb: "иметь"
        },
        file: {
            unit: {
                one: "байт",
                few: "байта",
                many: "байт"
            },
            verb: "иметь"
        },
        array: {
            unit: {
                one: "элемент",
                few: "элемента",
                many: "элементов"
            },
            verb: "иметь"
        },
        set: {
            unit: {
                one: "элемент",
                few: "элемента",
                many: "элементов"
            },
            verb: "иметь"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "число";
                case "object": {
                    if (Array.isArray(Z)) return "массив";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "ввод",
            email: "email адрес",
            url: "URL",
            emoji: "эмодзи",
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
            datetime: "ISO дата и время",
            date: "ISO дата",
            time: "ISO время",
            duration: "ISO длительность",
            ipv4: "IPv4 адрес",
            ipv6: "IPv6 адрес",
            cidrv4: "IPv4 диапазон",
            cidrv6: "IPv6 диапазон",
            base64: "строка в формате base64",
            base64url: "строка в формате base64url",
            json_string: "JSON строка",
            e164: "номер E.164",
            jwt: "JWT",
            template_literal: "ввод"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Неверный ввод: ожидалось ${Z.expected}, получено ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Неверный ввод: ожидалось ${cB(Z.values[0])}`;
                return `Неверный вариант: ожидалось одно из ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) {
                    let X = Number(Z.maximum),
                        I = _pB(X, J.unit.one, J.unit.few, J.unit.many);
                    return `Слишком большое значение: ожидалось, что ${Z.origin??"значение"} будет иметь ${Y}${Z.maximum.toString()} ${I}`
                }
                return `Слишком большое значение: ожидалось, что ${Z.origin??"значение"} будет ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) {
                    let X = Number(Z.minimum),
                        I = _pB(X, J.unit.one, J.unit.few, J.unit.many);
                    return `Слишком маленькое значение: ожидалось, что ${Z.origin} будет иметь ${Y}${Z.minimum.toString()} ${I}`
                }
                return `Слишком маленькое значение: ожидалось, что ${Z.origin} будет ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Неверная строка: должна начинаться с "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Неверная строка: должна заканчиваться на "${Y.suffix}"`;
                if (Y.format === "includes") return `Неверная строка: должна содержать "${Y.includes}"`;
                if (Y.format === "regex") return `Неверная строка: должна соответствовать шаблону ${Y.pattern}`;
                return `Неверный ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `Неверное число: должно быть кратным ${Z.divisor}`;
            case "unrecognized_keys":
                return `Нераспознанн${Z.keys.length>1?"ые":"ый"} ключ${Z.keys.length>1?"и":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Неверный ключ в ${Z.origin}`;
            case "invalid_union":
                return "Неверные входные данные";
            case "invalid_element":
                return `Неверное значение в ${Z.origin}`;
            default:
                return "Неверные входные данные"
        }
    }
};
