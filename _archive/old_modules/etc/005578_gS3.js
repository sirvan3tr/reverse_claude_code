var gS3 = () => {
    let A = {
        string: {
            unit: "ตัวอักษร",
            verb: "ควรมี"
        },
        file: {
            unit: "ไบต์",
            verb: "ควรมี"
        },
        array: {
            unit: "รายการ",
            verb: "ควรมี"
        },
        set: {
            unit: "รายการ",
            verb: "ควรมี"
        }
    };

    function Q(Z) {
        return A[Z] ?? null
    }
    let B = (Z) => {
            let Y = typeof Z;
            switch (Y) {
                case "number":
                    return Number.isNaN(Z) ? "ไม่ใช่ตัวเลข (NaN)" : "ตัวเลข";
                case "object": {
                    if (Array.isArray(Z)) return "อาร์เรย์ (Array)";
                    if (Z === null) return "ไม่มีค่า (null)";
                    if (Object.getPrototypeOf(Z) !== Object.prototype && Z.constructor) return Z.constructor.name
                }
            }
            return Y
        },
        G = {
            regex: "ข้อมูลที่ป้อน",
            email: "ที่อยู่อีเมล",
            url: "URL",
            emoji: "อิโมจิ",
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
            datetime: "วันที่เวลาแบบ ISO",
            date: "วันที่แบบ ISO",
            time: "เวลาแบบ ISO",
            duration: "ช่วงเวลาแบบ ISO",
            ipv4: "ที่อยู่ IPv4",
            ipv6: "ที่อยู่ IPv6",
            cidrv4: "ช่วง IP แบบ IPv4",
            cidrv6: "ช่วง IP แบบ IPv6",
            base64: "ข้อความแบบ Base64",
            base64url: "ข้อความแบบ Base64 สำหรับ URL",
            json_string: "ข้อความแบบ JSON",
            e164: "เบอร์โทรศัพท์ระหว่างประเทศ (E.164)",
            jwt: "โทเคน JWT",
            template_literal: "ข้อมูลที่ป้อน"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น ${Z.expected} แต่ได้รับ ${B(Z.input)}`;
            case "invalid_value":
                if (Z.values.length === 1) return `ค่าไม่ถูกต้อง: ควรเป็น ${cB(Z.values[0])}`;
                return `ตัวเลือกไม่ถูกต้อง: ควรเป็นหนึ่งใน ${EQ(Z.values,"|")}`;
            case "too_big": {
                let Y = Z.inclusive ? "ไม่เกิน" : "น้อยกว่า",
                    J = Q(Z.origin);
                if (J) return `เกินกำหนด: ${Z.origin??"ค่า"} ควรมี${Y} ${Z.maximum.toString()} ${J.unit??"รายการ"}`;
                return `เกินกำหนด: ${Z.origin??"ค่า"} ควรมี${Y} ${Z.maximum.toString()}`
            }
            case "too_small": {
                let Y = Z.inclusive ? "อย่างน้อย" : "มากกว่า",
                    J = Q(Z.origin);
                if (J) return `น้อยกว่ากำหนด: ${Z.origin} ควรมี${Y} ${Z.minimum.toString()} ${J.unit}`;
                return `น้อยกว่ากำหนด: ${Z.origin} ควรมี${Y} ${Z.minimum.toString()}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `รูปแบบไม่ถูกต้อง: ข้อความต้องขึ้นต้นด้วย "${Y.prefix}"`;
                if (Y.format === "ends_with") return `รูปแบบไม่ถูกต้อง: ข้อความต้องลงท้ายด้วย "${Y.suffix}"`;
                if (Y.format === "includes") return `รูปแบบไม่ถูกต้อง: ข้อความต้องมี "${Y.includes}" อยู่ในข้อความ`;
                if (Y.format === "regex") return `รูปแบบไม่ถูกต้อง: ต้องตรงกับรูปแบบที่กำหนด ${Y.pattern}`;
                return `รูปแบบไม่ถูกต้อง: ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `ตัวเลขไม่ถูกต้อง: ต้องเป็นจำนวนที่หารด้วย ${Z.divisor} ได้ลงตัว`;
            case "unrecognized_keys":
                return `พบคีย์ที่ไม่รู้จัก: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `คีย์ไม่ถูกต้องใน ${Z.origin}`;
            case "invalid_union":
                return "ข้อมูลไม่ถูกต้อง: ไม่ตรงกับรูปแบบยูเนียนที่กำหนดไว้";
            case "invalid_element":
                return `ข้อมูลไม่ถูกต้องใน ${Z.origin}`;
            default:
                return "ข้อมูลไม่ถูกต้อง"
        }
    }
};
