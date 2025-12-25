var lw = U((dF2) => {
    Object.defineProperty(dF2, "__esModule", {
        value: !0
    });
    dF2.EndpointMap = void 0;
    dF2.isTcpSubchannelAddress = mSA;
    dF2.subchannelAddressEqual = QZ1;
    dF2.subchannelAddressToString = gF2;
    dF2.stringToSubchannelAddress = mC5;
    dF2.endpointEqual = dC5;
    dF2.endpointToString = pC5;
    dF2.endpointHasAddress = uF2;
    var hF2 = LA("net");

    function mSA(A) {
        return "port" in A
    }

    function QZ1(A, Q) {
        if (!A && !Q) return !0;
        if (!A || !Q) return !1;
        if (mSA(A)) return mSA(Q) && A.host === Q.host && A.port === Q.port;
        else return !mSA(Q) && A.path === Q.path
    }

    function gF2(A) {
        if (mSA(A))
            if ((0, hF2.isIPv6)(A.host)) return "[" + A.host + "]:" + A.port;
            else return A.host + ":" + A.port;
        else return A.path
    }
    var uC5 = 443;

    function mC5(A, Q) {
        if ((0, hF2.isIP)(A)) return {
            host: A,
            port: Q !== null && Q !== void 0 ? Q : uC5
        };
        else return {
            path: A
        }
    }

    function dC5(A, Q) {
        if (A.addresses.length !== Q.addresses.length) return !1;
        for (let B = 0; B < A.addresses.length; B++)
            if (!QZ1(A.addresses[B], Q.addresses[B])) return !1;
        return !0
    }

    function pC5(A) {
        return "[" + A.addresses.map(gF2).join(", ") + "]"
    }

    function uF2(A, Q) {
        for (let B of A.addresses)
            if (QZ1(B, Q)) return !0;
        return !1
    }

    function uSA(A, Q) {
        if (A.addresses.length !== Q.addresses.length) return !1;
        for (let B of A.addresses) {
            let G = !1;
            for (let Z of Q.addresses)
                if (QZ1(B, Z)) {
                    G = !0;
                    break
                } if (!G) return !1
        }
        return !0
    }
    class mF2 {
        constructor() {
            this.map = new Set
        }
        get size() {
            return this.map.size
        }
        getForSubchannelAddress(A) {
            for (let Q of this.map)
                if (uF2(Q.key, A)) return Q.value;
            return
        }
        deleteMissing(A) {
            let Q = [];
            for (let B of this.map) {
                let G = !1;
                for (let Z of A)
                    if (uSA(Z, B.key)) G = !0;
                if (!G) Q.push(B.value), this.map.delete(B)
            }
            return Q
        }
        get(A) {
            for (let Q of this.map)
                if (uSA(A, Q.key)) return Q.value;
            return
        }
        set(A, Q) {
            for (let B of this.map)
                if (uSA(A, B.key)) {
                    B.value = Q;
                    return
                } this.map.add({
                key: A,
                value: Q
            })
        }
        delete(A) {
            for (let Q of this.map)
                if (uSA(A, Q.key)) {
                    this.map.delete(Q);
                    return
                }
        }
        has(A) {
            for (let Q of this.map)
                if (uSA(A, Q.key)) return !0;
            return !1
        }
        clear() {
            this.map.clear()
        }* keys() {
            for (let A of this.map) yield A.key
        }* values() {
            for (let A of this.map) yield A.value
        }* entries() {
            for (let A of this.map) yield [A.key, A.value]
        }
    }
    dF2.EndpointMap = mF2
});
