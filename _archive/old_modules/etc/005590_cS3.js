var cS3 = () => {
    let A = {
        string: {
            unit: "ký tự",
            verb: "có"
        },
        file: {
            unit: "byte",
            verb: "có"
        },
        array: {
            unit: "phần tử",
            verb: "có"
        },
        set: {
            unit: "phần tử",
            verb: "có"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "NaN" : "số";
                case "object": {
                    if (Array.isArray(Z)) return "mảng";
                    if (Z === null) return "null";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "đầu vào",
            email: "địa chỉ email",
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
            datetime: "ngày giờ ISO",
            date: "ngày ISO",
            time: "giờ ISO",
            duration: "khoảng thời gian ISO",
            ipv4: "địa chỉ IPv4",
            ipv6: "địa chỉ IPv6",
            cidrv4: "dải IPv4",
            cidrv6: "dải IPv6",
            base64: "chuỗi mã hóa base64",
            base64url: "chuỗi mã hóa base64url",
            json_string: "chuỗi JSON",
            e164: "số E.164",
            jwt: "JWT",
            template_literal: "đầu vào"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `Đầu vào không hợp lệ: mong đợi ${Z.expected}, nhận được ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `Đầu vào không hợp lệ: mong đợi ${cB(Z.values[0])}`;
                return `Tùy chọn không hợp lệ: mong đợi một trong các giá trị ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "<=" : "<",
                    J = Q(Z.origin);
                if (J) return `Quá lớn: mong đợi ${Z.origin??"giá trị"} ${J.verb} ${Y}${Z.maximum.toString()} ${J.unit??"phần tử"}`;
                return `Quá lớn: mong đợi ${Z.origin??"giá trị"} ${Y}${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? ">=" : ">",
                    J = Q(Z.origin);
                if (J) return `Quá nhỏ: mong đợi ${Z.origin} ${J.verb} ${Y}${Z.minimum.toString()} ${J.unit}`;
                return `Quá nhỏ: mong đợi ${Z.origin} ${Y}${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `Chuỗi không hợp lệ: phải bắt đầu bằng "${Y.prefix}"`;
                if (Y.format === "ends_with") return `Chuỗi không hợp lệ: phải kết thúc bằng "${Y.suffix}"`;
                if (Y.format === "includes") return `Chuỗi không hợp lệ: phải bao gồm "${Y.includes}"`;
                if (Y.format === "regex") return `Chuỗi không hợp lệ: phải khớp với mẫu ${Y.pattern}`;
                return `${G[Y.format]??Z.format} không hợp lệ`
            }
            case "not_multiple_of":
                return `Số không hợp lệ: phải là bội số của ${Z.divisor}`;
            case "unrecognized_keys":
                return `Khóa không được nhận dạng: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `Khóa không hợp lệ trong ${Z.origin}`;
            case "invalid_union":
                return "Đầu vào không hợp lệ";
            case "invalid_element":
                return `Giá trị không hợp lệ trong ${Z.origin}`;
            default:
                return "Đầu vào không hợp lệ"
        }
    }
};
