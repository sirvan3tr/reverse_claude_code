var VS3 = (A) => {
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
    HS3 = () => {
        let A = {
            string: {
                unit: "characters",
                verb: "to have"
            },
            file: {
                unit: "bytes",
                verb: "to have"
            },
            array: {
                unit: "items",
                verb: "to have"
            },
            set: {
                unit: "items",
                verb: "to have"
            }
        };

        function Q(G) {
            return A[G] ?? null
        }
        let B = {
            regex: "input",
            email: "email address",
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
            datetime: "ISO datetime",
            date: "ISO date",
            time: "ISO time",
            duration: "ISO duration",
            ipv4: "IPv4 address",
            ipv6: "IPv6 address",
            cidrv4: "IPv4 range",
            cidrv6: "IPv6 range",
            base64: "base64-encoded string",
            base64url: "base64url-encoded string",
            json_string: "JSON string",
            e164: "E.164 number",
            jwt: "JWT",
            template_literal: "input"
        };
        return (G) => {
            switch (G.code) {
                case "invalid_type":
                    return `Invalid input: expected ${G.expected}, received ${VS3(G.input)}`;
                case "invalid_value":
                    if (G.values.length === 1) return `Invalid input: expected ${cB(G.values[0])}`;
                    return `Invalid option: expected one of ${EQ(G.values,"|")}`;
                case "too_big": {
                    let Z = G.inclusive ? "<=" : "<",
                        Y = Q(G.origin);
                    if (Y) return `Too big: expected ${G.origin??"value"} to have ${Z}${G.maximum.toString()} ${Y.unit??"elements"}`;
                    return `Too big: expected ${G.origin??"value"} to be ${Z}${G.maximum.toString()}`
                }
                case "too_small": {
                    let Z = G.inclusive ? ">=" : ">",
                        Y = Q(G.origin);
                    if (Y) return `Too small: expected ${G.origin} to have ${Z}${G.minimum.toString()} ${Y.unit}`;
                    return `Too small: expected ${G.origin} to be ${Z}${G.minimum.toString()}`
                }
                case "invalid_format": {
                    let Z = G;
                    if (Z.format === "starts_with") return `Invalid string: must start with "${Z.prefix}"`;
                    if (Z.format === "ends_with") return `Invalid string: must end with "${Z.suffix}"`;
                    if (Z.format === "includes") return `Invalid string: must include "${Z.includes}"`;
                    if (Z.format === "regex") return `Invalid string: must match pattern ${Z.pattern}`;
                    return `Invalid ${B[Z.format]??G.format}`
                }
                case "not_multiple_of":
                    return `Invalid number: must be a multiple of ${G.divisor}`;
                case "unrecognized_keys":
                    return `Unrecognized key${G.keys.length>1?"s":""}: ${EQ(G.keys,", ")}`;
                case "invalid_key":
                    return `Invalid key in ${G.origin}`;
                case "invalid_union":
                    return "Invalid input";
                case "invalid_element":
                    return `Invalid value in ${G.origin}`;
                default:
                    return "Invalid input"
            }
        }
    };
