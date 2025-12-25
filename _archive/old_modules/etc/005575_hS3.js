var hS3 = () => {
    let A = {
        string: {
            unit: "எழுத்துக்கள்",
            verb: "கொண்டிருக்க வேண்டும்"
        },
        file: {
            unit: "பைட்டுகள்",
            verb: "கொண்டிருக்க வேண்டும்"
        },
        array: {
            unit: "உறுப்புகள்",
            verb: "கொண்டிருக்க வேண்டும்"
        },
        set: {
            unit: "உறுப்புகள்",
            verb: "கொண்டிருக்க வேண்டும்"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "எண் அல்லாதது" : "எண்";
                case "object": {
                    if (Array.isArray(Z)) return "அணி";
                    if (Z === null) return "வெறுமை";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "உள்ளீடு",
            email: "மின்னஞ்சல் முகவரி",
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
            datetime: "ISO தேதி நேரம்",
            date: "ISO தேதி",
            time: "ISO நேரம்",
            duration: "ISO கால அளவு",
            ipv4: "IPv4 முகவரி",
            ipv6: "IPv6 முகவரி",
            cidrv4: "IPv4 வரம்பு",
            cidrv6: "IPv6 வரம்பு",
            base64: "base64-encoded சரம்",
            base64url: "base64url-encoded சரம்",
            json_string: "JSON சரம்",
            e164: "E.164 எண்",
            jwt: "JWT",
            template_literal: "input"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${Z.expected}, பெறப்பட்டது ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${cB(Z.values[0])}`;
                return `தவறான விருப்பம்: எதிர்பார்க்கப்பட்டது ${EQ(Z.values,"|")} இல் ஒன்று`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${Z.origin??"மதிப்பு"} ${Y}${Z.maximum.toString()} ${J.unit??"உறுப்புகள்"} ஆக இருக்க வேண்டும்`;
                return `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${Z.origin??"மதிப்பு"} ${Y}${Z.maximum.toString()} ஆக இருக்க வேண்டும்`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${Z.origin} ${Y}${Z.minimum.toString()} ${J.unit} ஆக இருக்க வேண்டும்`;
                return `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${Z.origin} ${Y}${Z.minimum.toString()} ஆக இருக்க வேண்டும்`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `தவறான சரம்: "${Y.prefix}" இல் தொடங்க வேண்டும்`;
                if (Y.format === "ends_with") return `தவறான சரம்: "${Y.suffix}" இல் முடிவடைய வேண்டும்`;
                if (Y.format === "includes") return `தவறான சரம்: "${Y.includes}" ஐ உள்ளடக்க வேண்டும்`;
                if (Y.format === "regex") return `தவறான சரம்: ${Y.pattern} முறைபாட்டுடன் பொருந்த வேண்டும்`;
                return `தவறான ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `தவறான எண்: ${Z.divisor} இன் பலமாக இருக்க வேண்டும்`;
            case "unrecognized_keys":
                return `அடையாளம் தெரியாத விசை${Z.keys.length>1?"கள்":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `${Z.origin} இல் தவறான விசை`;
            case "invalid_union":
                return "தவறான உள்ளீடு";
            case "invalid_element":
                return `${Z.origin} இல் தவறான மதிப்பு`;
            default:
                return "தவறான உள்ளீடு"
        }
    }
};
