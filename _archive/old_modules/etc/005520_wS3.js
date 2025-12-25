var wS3 = () => {
    let A = {
        string: {
            unit: "אותיות",
            verb: "לכלול"
        },
        file: {
            unit: "בייטים",
            verb: "לכלול"
        },
        array: {
            unit: "פריטים",
            verb: "לכלול"
        },
        set: {
            unit: "פריטים",
            verb: "לכלול"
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
            regex: "קלט",
            email: "כתובת אימייל",
            url: "כתובת רשת",
            emoji: "אימוג'י",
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
            datetime: "תאריך וזמן ISO",
            date: "תאריך ISO",
            time: "זמן ISO",
            duration: "משך זמן ISO",
            ipv4: "כתובת IPv4",
            ipv6: "כתובת IPv6",
            cidrv4: "טווח IPv4",
            cidrv6: "טווח IPv6",
            base64: "מחרוזת בבסיס 64",
            base64url: "מחרוזת בבסיס 64 לכתובות רשת",
            json_string: "מחרוזת JSON",
            e164: "מספר E.164",
            jwt: "JWT",
            template_literal: "קלט"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `קלט לא תקין: צריך ${Z.expected}, התקבל ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `קלט לא תקין: צריך ${cB(Z.values[0])}`;
                return `קלט לא תקין: צריך אחת מהאפשרויות  ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `גדול מדי: ${Z.origin??"value"} צריך להיות ${Y}${Z.maximum.toString()} ${J.unit??"elements"}`;
                return `גדול מדי: ${Z.origin??"value"} צריך להיות ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `קטן מדי: ${Z.origin} צריך להיות ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `קטן מדי: ${Z.origin} צריך להיות ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `מחרוזת לא תקינה: חייבת להתחיל ב"${Y.prefix}"`;
                if (Y.format === "ends_with") return `מחרוזת לא תקינה: חייבת להסתיים ב "${Y.suffix}"`;
                if (Y.format === "includes") return `מחרוזת לא תקינה: חייבת לכלול "${Y.includes}"`;
                if (Y.format === "regex") return `מחרוזת לא תקינה: חייבת להתאים לתבנית ${Y.pattern}`;
                return `${G[Y.format]??Z.format} לא תקין`
            }
            case "not_multiple_of":
                return `מספר לא תקין: חייב להיות מכפלה של ${Z.divisor}`;
            case "unrecognized_keys":
                return `מפתח${Z.keys.length>1?"ות":""} לא מזוה${Z.keys.length>1?"ים":"ה"}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `מפתח לא תקין ב${Z.origin}`;
            case "invalid_union":
                return "קלט לא תקין";
            case "invalid_element":
                return `ערך לא תקין ב${Z.origin}`;
            default:
                return "קלט לא תקין"
        }
    }
};
