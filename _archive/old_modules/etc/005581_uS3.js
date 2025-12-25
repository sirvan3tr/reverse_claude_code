var uS3 = (A) => {
        let Q = typeof A;
        switch (Q) {
            case "number":
                return Number.isNaN(A) ? "NaN" : "number";
            case "object": {
                if (Array.isArray(A)) return "array";
                if (A === null) return "null";
                if (Object.getPrototypeOf(A) !== Object.prototype && A.constructor) return A.constructor.name
            }
        }
        return Q
    },
    mS3 = () => {
        let A = {
            string: {
                unit: "karakter",
                verb: "olmalı"
            },
            file: {
                unit: "bayt",
                verb: "olmalı"
            },
            array: {
                unit: "öğe",
                verb: "olmalı"
            },
            set: {
                unit: "öğe",
                verb: "olmalı"
            }
        };

        function Q(G) {
            return A[G] ?? null
        }
        let B = {
            regex: "girdi",
            email: "e-posta adresi",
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
            datetime: "ISO tarih ve saat",
            date: "ISO tarih",
            time: "ISO saat",
            duration: "ISO süre",
            ipv4: "IPv4 adresi",
            ipv6: "IPv6 adresi",
            cidrv4: "IPv4 aralığı",
            cidrv6: "IPv6 aralığı",
            base64: "base64 ile şifrelenmiş metin",
            base64url: "base64url ile şifrelenmiş metin",
            json_string: "JSON dizesi",
            e164: "E.164 sayısı",
            jwt: "JWT",
            template_literal: "Şablon dizesi"
        };
        return (G) => {
            switch (G.code) {
                case "invalid_type":
                    return `Geçersiz değer: beklenen ${G.expected}, alınan ${uS3(G.input)}`;
                case "invalid_value":
                    if (G.values.length === 1) return `Geçersiz değer: beklenen ${cB(G.values[0])}`;
                    return `Geçersiz seçenek: aşağıdakilerden biri olmalı: ${EQ(G.values,"|")}`;
                case "too_big": {
                    let Z = G.inclusive ? "<=" : "<",
                        Y = Q(G.origin);
                    if (Y) return `Çok büyük: beklenen ${G.origin??"değer"} ${Z}${G.maximum.toString()} ${Y.unit??"öğe"}`;
                    return `Çok büyük: beklenen ${G.origin??"değer"} ${Z}${G.maximum.toString()}`
                }
                case "too_small": {
                    let Z = G.inclusive ? ">=" : ">",
                        Y = Q(G.origin);
                    if (Y) return `Çok küçük: beklenen ${G.origin} ${Z}${G.minimum.toString()} ${Y.unit}`;
                    return `Çok küçük: beklenen ${G.origin} ${Z}${G.minimum.toString()}`
                }
                case "invalid_format": {
                    let Z = G;
                    if (Z.format === "starts_with") return `Geçersiz metin: "${Z.prefix}" ile başlamalı`;
                    if (Z.format === "ends_with") return `Geçersiz metin: "${Z.suffix}" ile bitmeli`;
                    if (Z.format === "includes") return `Geçersiz metin: "${Z.includes}" içermeli`;
                    if (Z.format === "regex") return `Geçersiz metin: ${Z.pattern} desenine uymalı`;
                    return `Geçersiz ${B[Z.format]??G.format}`
                }
                case "not_multiple_of":
                    return `Geçersiz sayı: ${G.divisor} ile tam bölünebilmeli`;
                case "unrecognized_keys":
                    return `Tanınmayan anahtar${G.keys.length>1?"lar":""}: ${EQ(G.keys,", ")}`;
                case "invalid_key":
                    return `${G.origin} içinde geçersiz anahtar`;
                case "invalid_union":
                    return "Geçersiz değer";
                case "invalid_element":
                    return `${G.origin} içinde geçersiz değer`;
                default:
                    return "Geçersiz değer"
            }
        }
    };
