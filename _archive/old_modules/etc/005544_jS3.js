var jS3 = () => {
    let A = {
        string: {
            unit: "aksara",
            verb: "mempunyai"
        },
        file: {
            unit: "bait",
            verb: "mempunyai"
        },
        array: {
            unit: "elemen",
            verb: "mempunyai"
        },
        set: {
            unit: "elemen",
            verb: "mempunyai"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "nombor";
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
            email: "alamat e-mel",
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
            datetime: "tarikh masa ISO",
            date: "tarikh ISO",
            time: "masa ISO",
            duration: "tempoh ISO",
            ipv4: "alamat IPv4",
            ipv6: "alamat IPv6",
            cidrv4: "julat IPv4",
            cidrv6: "julat IPv6",
            base64: "string dikodkan base64",
            base64url: "string dikodkan base64url",
            json_string: "string JSON",
            e164: "nombor E.164",
            jwt: "JWT",
            template_literal: "input"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Input tidak sah: dijangka ${Z.expected}, diterima ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Input tidak sah: dijangka ${cB(Z.values[0])}`;
                return `Pilihan tidak sah: dijangka salah satu daripada ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Terlalu besar: dijangka ${Z.origin??"nilai"} ${J.verb} ${Y}${Z.maximum.toString()} ${J.unit??"elemen"}`;
                return `Terlalu besar: dijangka ${Z.origin??"nilai"} adalah ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Terlalu kecil: dijangka ${Z.origin} ${J.verb} ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Terlalu kecil: dijangka ${Z.origin} adalah ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `String tidak sah: mesti bermula dengan "${Y.prefix}"`;
                if (Y.format === "ends_with") return `String tidak sah: mesti berakhir dengan "${Y.suffix}"`;
                if (Y.format === "includes") return `String tidak sah: mesti mengandungi "${Y.includes}"`;
                if (Y.format === "regex") return `String tidak sah: mesti sepadan dengan corak ${Y.pattern}`;
                return `${G[Y.format]??Z.format} tidak sah`
            }
            case "not_multiple_of":
                return `Nombor tidak sah: perlu gandaan ${Z.divisor}`;
            case "unrecognized_keys":
                return `Kunci tidak dikenali: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Kunci tidak sah dalam ${Z.origin}`;
            case "invalid_union":
                return "Input tidak sah";
            case "invalid_element":
                return `Nilai tidak sah dalam ${Z.origin}`;
            default:
                return "Input tidak sah"
        }
    }
};
