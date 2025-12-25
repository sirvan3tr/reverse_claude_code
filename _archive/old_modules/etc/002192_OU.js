var OU = U((Sn4) => {
    var u_1 = {
            warningEmitted: !1
        },
        _n4 = (A) => {
            if (A && !u_1.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) u_1.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        };

    function jn4(A, Q, B) {
        if (!A.$source) A.$source = {};
        return A.$source[Q] = B, A
    }

    function Tn4(A, Q, B) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[Q] = B
    }

    function Pn4(A, Q, B) {
        if (!A.$source) A.$source = {};
        return A.$source[Q] = B, A
    }
    Sn4.emitWarningIfUnsupportedVersion = _n4;
    Sn4.setCredentialFeature = jn4;
    Sn4.setFeature = Tn4;
    Sn4.setTokenFeature = Pn4;
    Sn4.state = u_1
});
