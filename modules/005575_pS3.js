var pS3 = () => {
    let A = {
        string: {
            unit: "حروف",
            verb: "ہونا"
        },
        file: {
            unit: "بائٹس",
            verb: "ہونا"
        },
        array: {
            unit: "آئٹمز",
            verb: "ہونا"
        },
        set: {
            unit: "آئٹمز",
            verb: "ہونا"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "نمبر";
                case "object": {
                    if (Array.isArray(Z)) return "آرے";
                    if (Z === null) return "نل";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "ان پٹ",
            email: "ای میل ایڈریس",
            url: "یو آر ایل",
            emoji: "ایموجی",
            uuid: "یو یو آئی ڈی",
            uuidv4: "یو یو آئی ڈی وی 4",
            uuidv6: "یو یو آئی ڈی وی 6",
            nanoid: "نینو آئی ڈی",
            guid: "جی یو آئی ڈی",
            cuid: "سی یو آئی ڈی",
            cuid2: "سی یو آئی ڈی 2",
            ulid: "یو ایل آئی ڈی",
            xid: "ایکس آئی ڈی",
            ksuid: "کے ایس یو آئی ڈی",
            datetime: "آئی ایس او ڈیٹ ٹائم",
            date: "آئی ایس او تاریخ",
            time: "آئی ایس او وقت",
            duration: "آئی ایس او مدت",
            ipv4: "آئی پی وی 4 ایڈریس",
            ipv6: "آئی پی وی 6 ایڈریس",
            cidrv4: "آئی پی وی 4 رینج",
            cidrv6: "آئی پی وی 6 رینج",
            base64: "بیس 64 ان کوڈڈ سٹرنگ",
            base64url: "بیس 64 یو آر ایل ان کوڈڈ سٹرنگ",
            json_string: "جے ایس او این سٹرنگ",
            e164: "ای 164 نمبر",
            jwt: "جے ڈبلیو ٹی",
            template_literal: "ان پٹ"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `غلط ان پٹ: ${Z.expected} متوقع تھا، ${B(Z.input)} موصول ہوا`;
            case "invalid_value":
                if (Z.values.length === 1) return `غلط ان پٹ: ${cB(Z.values[0])} متوقع تھا`;
                return `غلط آپشن: ${EQ(Z.values,"|")} میں سے ایک متوقع تھا`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `بہت بڑا: ${Z.origin??"ویلیو"} کے ${Y}${Z.maximum.toString()} ${J.unit??"عناصر"} ہونے متوقع تھے`;
                return `بہت بڑا: ${Z.origin??"ویلیو"} کا ${Y}${Z.maximum.toString()} ہونا متوقع تھا`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `بہت چھوٹا: ${Z.origin} کے ${Y}${Z.minimum.toString()} ${J.unit} ہونے متوقع تھے`;
                return `بہت چھوٹا: ${Z.origin} کا ${Y}${Z.minimum.toString()} ہونا متوقع تھا`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `غلط سٹرنگ: "${Y.prefix}" سے شروع ہونا چاہیے`;
                if (Y.format === "ends_with") return `غلط سٹرنگ: "${Y.suffix}" پر ختم ہونا چاہیے`;
                if (Y.format === "includes") return `غلط سٹرنگ: "${Y.includes}" شامل ہونا چاہیے`;
                if (Y.format === "regex") return `غلط سٹرنگ: پیٹرن ${Y.pattern} سے میچ ہونا چاہیے`;
                return `غلط ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `غلط نمبر: ${Z.divisor} کا مضاعف ہونا چاہیے`;
            case "unrecognized_keys":
                return `غیر تسلیم شدہ کی${Z.keys.length>1?"ز":""}: ${EQ(Z.keys,"، ")}`;
            case "invalid_key":
                return `${Z.origin} میں غلط کی`;
            case "invalid_union":
                return "غلط ان پٹ";
            case "invalid_element":
                return `${Z.origin} میں غلط ویلیو`;
            default:
                return "غلط ان پٹ"
        }
    }
};
