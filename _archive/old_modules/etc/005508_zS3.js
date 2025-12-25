var zS3 = () => {
    let A = {
        string: {
            unit: "کاراکتر",
            verb: "داشته باشد"
        },
        file: {
            unit: "بایت",
            verb: "داشته باشد"
        },
        array: {
            unit: "آیتم",
            verb: "داشته باشد"
        },
        set: {
            unit: "آیتم",
            verb: "داشته باشد"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "عدد";
                case "object": {
                    if (Array.isArray(Z)) return "آرایه";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "ورودی",
            email: "آدرس ایمیل",
            url: "URL",
            emoji: "ایموجی",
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
            datetime: "تاریخ و زمان ایزو",
            date: "تاریخ ایزو",
            time: "زمان ایزو",
            duration: "مدت زمان ایزو",
            ipv4: "IPv4 آدرس",
            ipv6: "IPv6 آدرس",
            cidrv4: "IPv4 دامنه",
            cidrv6: "IPv6 دامنه",
            base64: "base64-encoded رشته",
            base64url: "base64url-encoded رشته",
            json_string: "JSON رشته",
            e164: "E.164 عدد",
            jwt: "JWT",
            template_literal: "ورودی"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `ورودی نامعتبر: می‌بایست ${Z.expected} می‌بود، ${B(Z.input)} دریافت شد`;
            case "invalid_value":
                if (Z.values.length === 1) return `ورودی نامعتبر: می‌بایست ${cB(Z.values[0])} می‌بود`;
                return `گزینه نامعتبر: می‌بایست یکی از ${EQ(Z.values,"|")} می‌بود`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `خیلی بزرگ: ${Z.origin??"مقدار"} باید ${Y}${Z.maximum.toString()} ${J.unit??"عنصر"} باشد`;
                return `خیلی بزرگ: ${Z.origin??"مقدار"} باید ${Y}${Z.maximum.toString()} باشد`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `خیلی کوچک: ${Z.origin} باید ${Y}${Z.minimum.toString()} ${J.unit} باشد`;
                return `خیلی کوچک: ${Z.origin} باید ${Y}${Z.minimum.toString()} باشد`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `رشته نامعتبر: باید با "${Y.prefix}" شروع شود`;
                if (Y.format === "ends_with") return `رشته نامعتبر: باید با "${Y.suffix}" تمام شود`;
                if (Y.format === "includes") return `رشته نامعتبر: باید شامل "${Y.includes}" باشد`;
                if (Y.format === "regex") return `رشته نامعتبر: باید با الگوی ${Y.pattern} مطابقت داشته باشد`;
                return `${G[Y.format]??Z.format} نامعتبر`
            }
            case "not_multiple_of":
                return `عدد نامعتبر: باید مضرب ${Z.divisor} باشد`;
            case "unrecognized_keys":
                return `کلید${Z.keys.length>1?"های":""} ناشناس: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `کلید ناشناس در ${Z.origin}`;
            case "invalid_union":
                return "ورودی نامعتبر";
            case "invalid_element":
                return `مقدار نامعتبر در ${Z.origin}`;
            default:
                return "ورودی نامعتبر"
        }
    }
};
