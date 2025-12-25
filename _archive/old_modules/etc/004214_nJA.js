var nJA = U((MjB) => {
    Object.defineProperty(MjB, "__esModule", {
        value: !0
    });
    MjB.createCrypto = JF3;
    MjB.hasBrowserCrypto = OjB;
    MjB.fromArrayBufferToHex = XF3;
    var ZF3 = UjB(),
        YF3 = LjB();

    function JF3() {
        if (OjB()) return new ZF3.BrowserCrypto;
        return new YF3.NodeCrypto
    }

    function OjB() {
        return typeof window < "u" && typeof window.crypto < "u" && typeof window.crypto.subtle < "u"
    }

    function XF3(A) {
        return Array.from(new Uint8Array(A)).map((B) => {
            return B.toString(16).padStart(2, "0")
        }).join("")
    }
});
