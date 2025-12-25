var CxA = U((MU2) => {
    Object.defineProperty(MU2, "__esModule", {
        value: !0
    });
    MU2.durationMessageToDuration = qO5;
    MU2.msToDuration = NO5;
    MU2.durationToMs = LO5;
    MU2.isDuration = OO5;
    MU2.isDurationMessage = MO5;
    MU2.parseDuration = _O5;
    MU2.durationToString = jO5;

    function qO5(A) {
        return {
            seconds: Number.parseInt(A.seconds),
            nanos: A.nanos
        }
    }

    function NO5(A) {
        return {
            seconds: A / 1000 | 0,
            nanos: A % 1000 * 1e6 | 0
        }
    }

    function LO5(A) {
        return A.seconds * 1000 + A.nanos / 1e6 | 0
    }

    function OO5(A) {
        return typeof A.seconds === "number" && typeof A.nanos === "number"
    }

    function MO5(A) {
        return typeof A.seconds === "string" && typeof A.nanos === "number"
    }
    var RO5 = /^(\d+)(?:\.(\d+))?s$/;

    function _O5(A) {
        let Q = A.match(RO5);
        if (!Q) return null;
        return {
            seconds: Number.parseInt(Q[1], 10),
            nanos: Q[2] ? Number.parseInt(Q[2].padEnd(9, "0"), 10) : 0
        }
    }

    function jO5(A) {
        if (A.nanos === 0) return `${A.seconds}s`;
        let Q;
        if (A.nanos % 1e6 === 0) Q = 1e6;
        else if (A.nanos % 1000 === 0) Q = 1000;
        else Q = 1;
        return `${A.seconds}.${A.nanos/Q}s`
    }
});
