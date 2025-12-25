var ZwQ = U((BwQ) => {
    Object.defineProperty(BwQ, "__esModule", {
        value: !0
    });
    BwQ.checkUrl = void 0;
    var x26 = KK(),
        y26 = "169.254.170.2",
        v26 = "169.254.170.23",
        k26 = "[fd00:ec2::23]",
        b26 = (A, Q) => {
            if (A.protocol === "https:") return;
            if (A.hostname === y26 || A.hostname === v26 || A.hostname === k26) return;
            if (A.hostname.includes("[")) {
                if (A.hostname === "[::1]" || A.hostname === "[0000:0000:0000:0000:0000:0000:0000:0001]") return
            } else {
                if (A.hostname === "localhost") return;
                let B = A.hostname.split("."),
                    G = (Z) => {
                        let Y = parseInt(Z, 10);
                        return 0 <= Y && Y <= 255
                    };
                if (B[0] === "127" && G(B[1]) && G(B[2]) && G(B[3]) && B.length === 4) return
            }
            throw new x26.CredentialsProviderError(`URL not accepted. It must either be HTTPS or match one of the following:
  - loopback CIDR 127.0.0.0/8 or [::1/128]
  - ECS container host 169.254.170.2
  - EKS container host 169.254.170.23 or [fd00:ec2::23]`, {
                logger: Q
            })
        };
    BwQ.checkUrl = b26
});
