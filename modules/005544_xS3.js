var xS3 = () => {
    let A = {
        string: {
            unit: "توکي",
            verb: "ولري"
        },
        file: {
            unit: "بایټس",
            verb: "ولري"
        },
        array: {
            unit: "توکي",
            verb: "ولري"
        },
        set: {
            unit: "توکي",
            verb: "ولري"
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
                    if (Array.isArray(Z)) return "ارې";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "ورودي",
            email: "بریښنالیک",
            url: "یو آر ال",
            emoji: "ایموجي",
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
            datetime: "نیټه او وخت",
            date: "نېټه",
            time: "وخت",
            duration: "موده",
            ipv4: "د IPv4 پته",
            ipv6: "د IPv6 پته",
            cidrv4: "د IPv4 ساحه",
            cidrv6: "د IPv6 ساحه",
            base64: "base64-encoded متن",
            base64url: "base64url-encoded متن",
            json_string: "JSON متن",
            e164: "د E.164 شمېره",
            jwt: "JWT",
            template_literal: "ورودي"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `ناسم ورودي: باید ${Z.expected} وای, مګر ${B(Z.input)} ترلاسه شو`;
            case "invalid_value":
                if (Z.values.length === 1) return `ناسم ورودي: باید ${cB(Z.values[0])} وای`;
                return `ناسم انتخاب: باید یو له ${EQ(Z.values,"|")} څخه وای`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `ډیر لوی: ${Z.origin??"ارزښت"} باید ${Y}${Z.maximum.toString()} ${J.unit??"عنصرونه"} ولري`;
                return `ډیر لوی: ${Z.origin??"ارزښت"} باید ${Y}${Z.maximum.toString()} وي`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `ډیر کوچنی: ${Z.origin} باید ${Y}${Z.minimum.toString()} ${J.unit} ولري`;
                return `ډیر کوچنی: ${Z.origin} باید ${Y}${Z.minimum.toString()} وي`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `ناسم متن: باید د "${Y.prefix}" سره پیل شي`;
                if (Y.format === "ends_with") return `ناسم متن: باید د "${Y.suffix}" سره پای ته ورسيږي`;
                if (Y.format === "includes") return `ناسم متن: باید "${Y.includes}" ولري`;
                if (Y.format === "regex") return `ناسم متن: باید د ${Y.pattern} سره مطابقت ولري`;
                return `${G[Y.format]??Z.format} ناسم دی`
            }
            case "not_multiple_of":
                return `ناسم عدد: باید د ${Z.divisor} مضرب وي`;
            case "unrecognized_keys":
                return `ناسم ${Z.keys.length>1?"کلیډونه":"کلیډ"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `ناسم کلیډ په ${Z.origin} کې`;
            case "invalid_union":
                return "ناسمه ورودي";
            case "invalid_element":
                return `ناسم عنصر په ${Z.origin} کې`;
            default:
                return "ناسمه ورودي"
        }
    }
};
