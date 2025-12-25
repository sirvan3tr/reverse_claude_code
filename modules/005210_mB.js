var _mB = O(() => {
    ZmB();
    XmB();
    WmB();
    CmB();
    $mB();
    MmB();
    O00();
    HW();
    h00 = h7("DefaultAzureCredential");
    A91 = class A91 extends y00 {
        constructor(A) {
            let Q = process.env.AZURE_TOKEN_CREDENTIALS ? process.env.AZURE_TOKEN_CREDENTIALS.trim().toLowerCase() : void 0,
                B = [vT3, kT3, yT3],
                G = [bT3, xT3, ST3],
                Z = [];
            if (Q) switch (Q) {
                case "dev":
                    Z = B;
                    break;
                case "prod":
                    Z = G;
                    break;
                default: {
                    let J = `Invalid value for AZURE_TOKEN_CREDENTIALS = ${process.env.AZURE_TOKEN_CREDENTIALS}. Valid values are 'prod' or 'dev'.`;
                    throw h00.warning(J), Error(J)
                }
            } else Z = [...G, ...B];
            let Y = Z.map((J) => {
                try {
                    return J(A)
                } catch (X) {
                    return h00.warning(`Skipped ${J.name} because of an error creating the credential: ${X}`), new RmB(J.name, X.message)
                }
            });
            super(...Y)
        }
    }
});

