var Zt1 = U((sPB) => {
    Object.defineProperty(sPB, "__esModule", {
        value: !0
    });
    sPB.ExternalAccountClient = void 0;
    var uz3 = Mn(),
        mz3 = ds1(),
        dz3 = is1(),
        pz3 = PQ1();
    class rPB {
        constructor() {
            throw Error("ExternalAccountClients should be initialized via: ExternalAccountClient.fromJSON(), directly via explicit constructors, eg. new AwsClient(options), new IdentityPoolClient(options), newPluggableAuthClientOptions, or via new GoogleAuth(options).getClient()")
        }
        static fromJSON(A, Q) {
            var B, G;
            if (A && A.type === uz3.EXTERNAL_ACCOUNT_TYPE)
                if ((B = A.credential_source) === null || B === void 0 ? void 0 : B.environment_id) return new dz3.AwsClient(A, Q);
                else if ((G = A.credential_source) === null || G === void 0 ? void 0 : G.executable) return new pz3.PluggableAuthClient(A, Q);
            else return new mz3.IdentityPoolClient(A, Q);
            else return null
        }
    }
    sPB.ExternalAccountClient = rPB
});
