var NS3 = () => {
    let A = {
        string: {
            unit: "karakter",
            verb: "memiliki"
        },
        file: {
            unit: "byte",
            verb: "memiliki"
        },
        array: {
            unit: "item",
            verb: "memiliki"
        },
        set: {
            unit: "item",
            verb: "memiliki"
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
            regex: "input",
            email: "alamat email",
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
            datetime: "tanggal dan waktu format ISO",
            date: "tanggal format ISO",
            time: "jam format ISO",
            duration: "durasi format ISO",
            ipv4: "alamat IPv4",
            ipv6: "alamat IPv6",
            cidrv4: "rentang alamat IPv4",
            cidrv6: "rentang alamat IPv6",
            base64: "string dengan enkode base64",
            base64url: "string dengan enkode base64url",
            json_string: "string JSON",
            e164: "angka E.164",
            jwt: "JWT",
            template_literal: "input"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Input tidak valid: diharapkan ${Z.expected}, diterima ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Input tidak valid: diharapkan ${cB(Z.values[0])}`;
                return `Pilihan tidak valid: diharapkan salah satu dari ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Terlalu besar: diharapkan ${Z.origin??"value"} memiliki ${Y}${Z.maximum.toString()} ${J.unit??"elemen"}`;
                return `Terlalu besar: diharapkan ${Z.origin??"value"} menjadi ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Terlalu kecil: diharapkan ${Z.origin} memiliki ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Terlalu kecil: diharapkan ${Z.origin} menjadi ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `String tidak valid: harus dimulai dengan "${Y.prefix}"`;
                if (Y.format === "ends_with") return `String tidak valid: harus berakhir dengan "${Y.suffix}"`;
                if (Y.format === "includes") return `String tidak valid: harus menyertakan "${Y.includes}"`;
                if (Y.format === "regex") return `String tidak valid: harus sesuai pola ${Y.pattern}`;
                return `${G[Y.format]??Z.format} tidak valid`
            }
            case "not_multiple_of":
                return `Angka tidak valid: harus kelipatan dari ${Z.divisor}`;
            case "unrecognized_keys":
                return `Kunci tidak dikenali ${Z.keys.length>1?"s":""}: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Kunci tidak valid di ${Z.origin}`;
            case "invalid_union":
                return "Input tidak valid";
            case "invalid_element":
                return `Nilai tidak valid di ${Z.origin}`;
            default:
                return "Input tidak valid"
        }
    }
};
