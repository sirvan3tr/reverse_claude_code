var m10 = U((hhG, WgB) => {
    var pM3 = JgB(),
        cM3 = IgB(),
        lM3 = {
            ec: ["ES256", "ES384", "ES512"],
            rsa: ["RS256", "PS256", "RS384", "PS384", "RS512", "PS512"],
            "rsa-pss": ["PS256", "PS384", "PS512"]
        },
        iM3 = {
            ES256: "prime256v1",
            ES384: "secp384r1",
            ES512: "secp521r1"
        };
    WgB.exports = function(A, Q) {
        if (!A || !Q) return;
        let B = Q.asymmetricKeyType;
        if (!B) return;
        let G = lM3[B];
        if (!G) throw Error(`Unknown key type "${B}".`);
        if (!G.includes(A)) throw Error(`"alg" parameter for "${B}" key type must be one of: ${G.join(", ")}.`);
        if (pM3) switch (B) {
            case "ec":
                let Z = Q.asymmetricKeyDetails.namedCurve,
                    Y = iM3[A];
                if (Z !== Y) throw Error(`"alg" parameter "${A}" requires curve "${Y}".`);
                break;
            case "rsa-pss":
                if (cM3) {
                    let J = parseInt(A.slice(-3), 10),
                        {
                            hashAlgorithm: X,
                            mgf1HashAlgorithm: I,
                            saltLength: W
                        } = Q.asymmetricKeyDetails;
                    if (X !== `sha${J}` || I !== X) throw Error(`Invalid key for this operation, its RSA-PSS parameters do not meet the requirements of "alg" ${A}.`);
                    if (W !== void 0 && W > J >> 3) throw Error(`Invalid key for this operation, its RSA-PSS parameter saltLength does not meet the requirements of "alg" ${A}.`)
                }
                break
        }
    }
});
