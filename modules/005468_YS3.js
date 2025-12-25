var YS3 = () => {
    let A = {
        string: {
            unit: "حرف",
            verb: "أن يحوي"
        },
        file: {
            unit: "بايت",
            verb: "أن يحوي"
        },
        array: {
            unit: "عنصر",
            verb: "أن يحوي"
        },
        set: {
            unit: "عنصر",
            verb: "أن يحوي"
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
            regex: "مدخل",
            email: "بريد إلكتروني",
            url: "رابط",
            emoji: "إيموجي",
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
            datetime: "تاريخ ووقت بمعيار ISO",
            date: "تاريخ بمعيار ISO",
            time: "وقت بمعيار ISO",
            duration: "مدة بمعيار ISO",
            ipv4: "عنوان IPv4",
            ipv6: "عنوان IPv6",
            cidrv4: "مدى عناوين بصيغة IPv4",
            cidrv6: "مدى عناوين بصيغة IPv6",
            base64: "نَص بترميز base64-encoded",
            base64url: "نَص بترميز base64url-encoded",
            json_string: "نَص على هيئة JSON",
            e164: "رقم هاتف بمعيار E.164",
            jwt: "JWT",
            template_literal: "مدخل"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `مدخلات غير مقبولة: يفترض إدخال ${Z.expected}، ولكن تم إدخال ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `مدخلات غير مقبولة: يفترض إدخال ${cB(Z.values[0])}`;
                return `اختيار غير مقبول: يتوقع انتقاء أحد هذه الخيارات: ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return ` أكبر من اللازم: يفترض أن تكون ${Z.origin??"القيمة"} ${Y} ${Z.maximum.toString()} ${J.unit??"عنصر"}`;
                return `أكبر من اللازم: يفترض أن تكون ${Z.origin??"القيمة"} ${Y} ${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `أصغر من اللازم: يفترض لـ ${Z.origin} أن يكون ${Y} ${Z.minimum.toString()} ${J.unit}`;
                return `أصغر من اللازم: يفترض لـ ${Z.origin} أن يكون ${Y} ${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `نَص غير مقبول: يجب أن يبدأ بـ "${Z.prefix}"`;
                if (Y.format === "ends_with") return `نَص غير مقبول: يجب أن ينتهي بـ "${Y.suffix}"`;
                if (Y.format === "includes") return `نَص غير مقبول: يجب أن يتضمَّن "${Y.includes}"`;
                if (Y.format === "regex") return `نَص غير مقبول: يجب أن يطابق النمط ${Y.pattern}`;
                return `${G[Y.format]??Z.format} غير مقبول`
            }
            case "not_multiple_of":
                return `رقم غير مقبول: يجب أن يكون من مضاعفات ${Z.divisor}`;
            case "unrecognized_keys":
                return `معرف${Z.keys.length>1?"ات":""} غريب${Z.keys.length>1?"ة":""}: ${EQ(Z.keys,"، ")}`;
            case "invalid_key":
                return `معرف غير مقبول في ${Z.origin}`;
            case "invalid_union":
                return "مدخل غير مقبول";
            case "invalid_element":
                return `مدخل غير مقبول في ${Z.origin}`;
            default:
                return "مدخل غير مقبول"
        }
    }
};
