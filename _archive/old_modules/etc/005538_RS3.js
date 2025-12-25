var RS3 = () => {
    let A = {
        string: {
            unit: "문자",
            verb: "to have"
        },
        file: {
            unit: "바이트",
            verb: "to have"
        },
        array: {
            unit: "개",
            verb: "to have"
        },
        set: {
            unit: "개",
            verb: "to have"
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
            regex: "입력",
            email: "이메일 주소",
            url: "URL",
            emoji: "이모지",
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
            datetime: "ISO 날짜시간",
            date: "ISO 날짜",
            time: "ISO 시간",
            duration: "ISO 기간",
            ipv4: "IPv4 주소",
            ipv6: "IPv6 주소",
            cidrv4: "IPv4 범위",
            cidrv6: "IPv6 범위",
            base64: "base64 인코딩 문자열",
            base64url: "base64url 인코딩 문자열",
            json_string: "JSON 문자열",
            e164: "E.164 번호",
            jwt: "JWT",
            template_literal: "입력"
        };
    return (Z) => {
        switch (Z.code) {
            case "invalid_type":
                return `잘못된 입력: 예상 타입은 ${Z.expected}, 받은 타입은 ${B(Z.input)}입니다`;
            case "invalid_value":
                if (Z.values.length === 1) return `잘못된 입력: 값은 ${cB(Z.values[0])} 이어야 합니다`;
                return `잘못된 옵션: ${EQ(Z.values,"또는 ")} 중 하나여야 합니다`;
            case "too_big": {
                let Y = Z.inclusive ? "이하" : "미만",
                    J = Y === "미만" ? "이어야 합니다" : "여야 합니다",
                    X = Q(Z.origin),
                    I = X?.unit ?? "요소";
                if (X) return `${Z.origin??"값"}이 너무 큽니다: ${Z.maximum.toString()}${I} ${Y}${J}`;
                return `${Z.origin??"값"}이 너무 큽니다: ${Z.maximum.toString()} ${Y}${J}`
            }
            case "too_small": {
                let Y = Z.inclusive ? "이상" : "초과",
                    J = Y === "이상" ? "이어야 합니다" : "여야 합니다",
                    X = Q(Z.origin),
                    I = X?.unit ?? "요소";
                if (X) return `${Z.origin??"값"}이 너무 작습니다: ${Z.minimum.toString()}${I} ${Y}${J}`;
                return `${Z.origin??"값"}이 너무 작습니다: ${Z.minimum.toString()} ${Y}${J}`
            }
            case "invalid_format": {
                let Y = Z;
                if (Y.format === "starts_with") return `잘못된 문자열: "${Y.prefix}"(으)로 시작해야 합니다`;
                if (Y.format === "ends_with") return `잘못된 문자열: "${Y.suffix}"(으)로 끝나야 합니다`;
                if (Y.format === "includes") return `잘못된 문자열: "${Y.includes}"을(를) 포함해야 합니다`;
                if (Y.format === "regex") return `잘못된 문자열: 정규식 ${Y.pattern} 패턴과 일치해야 합니다`;
                return `잘못된 ${G[Y.format]??Z.format}`
            }
            case "not_multiple_of":
                return `잘못된 숫자: ${Z.divisor}의 배수여야 합니다`;
            case "unrecognized_keys":
                return `인식할 수 없는 키: ${EQ(Z.keys,", ")}`;
            case "invalid_key":
                return `잘못된 키: ${Z.origin}`;
            case "invalid_union":
                return "잘못된 입력";
            case "invalid_element":
                return `잘못된 값: ${Z.origin}`;
            default:
                return "잘못된 입력"
        }
    }
};
