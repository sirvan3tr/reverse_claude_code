function vJ1(A, Q) {
    let B = {
        type: "string"
    };
    if (A.checks)
        for (let G of A.checks) switch (G.kind) {
            case "min":
                y5(B, "minLength", typeof B.minLength === "number" ? Math.max(B.minLength, G.value) : G.value, G.message, Q);
                break;
            case "max":
                y5(B, "maxLength", typeof B.maxLength === "number" ? Math.min(B.maxLength, G.value) : G.value, G.message, Q);
                break;
            case "email":
                switch (Q.emailStrategy) {
                    case "format:email":
                        GS(B, "email", G.message, Q);
                        break;
                    case "format:idn-email":
                        GS(B, "idn-email", G.message, Q);
                        break;
                    case "pattern:zod":
                        M$(B, BS.email, G.message, Q);
                        break
                }
                break;
            case "url":
                GS(B, "uri", G.message, Q);
                break;
            case "uuid":
                GS(B, "uuid", G.message, Q);
                break;
            case "regex":
                M$(B, G.regex, G.message, Q);
                break;
            case "cuid":
                M$(B, BS.cuid, G.message, Q);
                break;
            case "cuid2":
                M$(B, BS.cuid2, G.message, Q);
                break;
            case "startsWith":
                M$(B, RegExp(`^${sH0(G.value,Q)}`), G.message, Q);
                break;
            case "endsWith":
                M$(B, RegExp(`${sH0(G.value,Q)}$`), G.message, Q);
                break;
            case "datetime":
                GS(B, "date-time", G.message, Q);
                break;
            case "date":
                GS(B, "date", G.message, Q);
                break;
            case "time":
                GS(B, "time", G.message, Q);
                break;
            case "duration":
                GS(B, "duration", G.message, Q);
                break;
            case "length":
                y5(B, "minLength", typeof B.minLength === "number" ? Math.max(B.minLength, G.value) : G.value, G.message, Q), y5(B, "maxLength", typeof B.maxLength === "number" ? Math.min(B.maxLength, G.value) : G.value, G.message, Q);
                break;
            case "includes": {
                M$(B, RegExp(sH0(G.value, Q)), G.message, Q);
                break
            }
            case "ip": {
                if (G.version !== "v6") GS(B, "ipv4", G.message, Q);
                if (G.version !== "v4") GS(B, "ipv6", G.message, Q);
                break
            }
            case "base64url":
                M$(B, BS.base64url, G.message, Q);
                break;
            case "jwt":
                M$(B, BS.jwt, G.message, Q);
                break;
            case "cidr": {
                if (G.version !== "v6") M$(B, BS.ipv4Cidr, G.message, Q);
                if (G.version !== "v4") M$(B, BS.ipv6Cidr, G.message, Q);
                break
            }
            case "emoji":
                M$(B, BS.emoji(), G.message, Q);
                break;
            case "ulid": {
                M$(B, BS.ulid, G.message, Q);
                break
            }
            case "base64": {
                switch (Q.base64Strategy) {
                    case "format:binary": {
                        GS(B, "binary", G.message, Q);
                        break
                    }
                    case "contentEncoding:base64": {
                        y5(B, "contentEncoding", "base64", G.message, Q);
                        break
                    }
                    case "pattern:zod": {
                        M$(B, BS.base64, G.message, Q);
                        break
                    }
                }
                break
            }
            case "nanoid":
                M$(B, BS.nanoid, G.message, Q);
            case "toLowerCase":
            case "toUpperCase":
            case "trim":
                break;
            default:
                ((Z) => {})(G)
        }
    return B
}

