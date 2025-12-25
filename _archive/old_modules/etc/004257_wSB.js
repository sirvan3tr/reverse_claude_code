var wSB = U(($SB) => {
    Object.defineProperty($SB, "__esModule", {
        value: !0
    });
    $SB.PassThroughClient = void 0;
    var VC3 = bv();
    class Kt1 extends VC3.AuthClient {
        async request(A) {
            return this.transporter.request(A)
        }
        async getAccessToken() {
            return {}
        }
        async getRequestHeaders() {
            return {}
        }
    }
    $SB.PassThroughClient = Kt1;
    var HC3 = new Kt1;
    HC3.getAccessToken()
});
