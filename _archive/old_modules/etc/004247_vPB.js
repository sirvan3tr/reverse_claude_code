var vPB = U((BXA) => {
    var Zu = BXA && BXA.__classPrivateFieldGet || function(A, Q, B, G) {
            if (B === "a" && !G) throw TypeError("Private accessor was defined without a getter");
            if (typeof Q === "function" ? A !== Q || !G : !Q.has(A)) throw TypeError("Cannot read private member from an object whose class did not declare it");
            return B === "m" ? G : B === "a" ? G.call(A) : G ? G.value : Q.get(A)
        },
        kT, cs1, SPB, xPB, RQ1, ls1;
    Object.defineProperty(BXA, "__esModule", {
        value: !0
    });
    BXA.DefaultAwsSecurityCredentialsSupplier = void 0;
    class yPB {
        constructor(A) {
            kT.add(this), this.regionUrl = A.regionUrl, this.securityCredentialsUrl = A.securityCredentialsUrl, this.imdsV2SessionTokenUrl = A.imdsV2SessionTokenUrl, this.additionalGaxiosOptions = A.additionalGaxiosOptions
        }
        async getAwsRegion(A) {
            if (Zu(this, kT, "a", RQ1)) return Zu(this, kT, "a", RQ1);
            let Q = {};
            if (!Zu(this, kT, "a", RQ1) && this.imdsV2SessionTokenUrl) Q["x-aws-ec2-metadata-token"] = await Zu(this, kT, "m", cs1).call(this, A.transporter);
            if (!this.regionUrl) throw Error('Unable to determine AWS region due to missing "options.credential_source.region_url"');
            let B = {
                    ...this.additionalGaxiosOptions,
                    url: this.regionUrl,
                    method: "GET",
                    responseType: "text",
                    headers: Q
                },
                G = await A.transporter.request(B);
            return G.data.substr(0, G.data.length - 1)
        }
        async getAwsSecurityCredentials(A) {
            if (Zu(this, kT, "a", ls1)) return Zu(this, kT, "a", ls1);
            let Q = {};
            if (this.imdsV2SessionTokenUrl) Q["x-aws-ec2-metadata-token"] = await Zu(this, kT, "m", cs1).call(this, A.transporter);
            let B = await Zu(this, kT, "m", SPB).call(this, Q, A.transporter),
                G = await Zu(this, kT, "m", xPB).call(this, B, Q, A.transporter);
            return {
                accessKeyId: G.AccessKeyId,
                secretAccessKey: G.SecretAccessKey,
                token: G.Token
            }
        }
    }
    BXA.DefaultAwsSecurityCredentialsSupplier = yPB;
    kT = new WeakSet, cs1 = async function(Q) {
        let B = {
            ...this.additionalGaxiosOptions,
            url: this.imdsV2SessionTokenUrl,
            method: "PUT",
            responseType: "text",
            headers: {
                "x-aws-ec2-metadata-token-ttl-seconds": "300"
            }
        };
        return (await Q.request(B)).data
    }, SPB = async function(Q, B) {
        if (!this.securityCredentialsUrl) throw Error('Unable to determine AWS role name due to missing "options.credential_source.url"');
        let G = {
            ...this.additionalGaxiosOptions,
            url: this.securityCredentialsUrl,
            method: "GET",
            responseType: "text",
            headers: Q
        };
        return (await B.request(G)).data
    }, xPB = async function(Q, B, G) {
        return (await G.request({
            ...this.additionalGaxiosOptions,
            url: `${this.securityCredentialsUrl}/${Q}`,
            responseType: "json",
            headers: B
        })).data
    }, RQ1 = function() {
        return process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || null
    }, ls1 = function() {
        if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) return {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
            token: process.env.AWS_SESSION_TOKEN
        };
        return null
    }
});
