var AU0 = U((di2) => {
    Object.defineProperty(di2, "__esModule", {
        value: !0
    });
    di2.validateEvent = di2.assertTraits = di2.assertTrackEventProperties = di2.assertTrackEventName = di2.assertEventType = di2.assertEventExists = di2.assertUserIdentity = void 0;
    var Ws = r$0(),
        $4A = s$0(),
        t$0 = "is not a string",
        e$0 = "is not an object",
        ki2 = "is nil";

    function bi2(A) {
        var Q = ".userId/anonymousId/previousId/groupId",
            B = function(Z) {
                var Y, J, X;
                return (X = (J = (Y = Z.userId) !== null && Y !== void 0 ? Y : Z.anonymousId) !== null && J !== void 0 ? J : Z.groupId) !== null && X !== void 0 ? X : Z.previousId
            },
            G = B(A);
        if (!(0, $4A.exists)(G)) throw new Ws.ValidationError(Q, ki2);
        else if (!(0, $4A.isString)(G)) throw new Ws.ValidationError(Q, t$0)
    }
    di2.assertUserIdentity = bi2;

    function fi2(A) {
        if (!(0, $4A.exists)(A)) throw new Ws.ValidationError("Event", ki2);
        if (typeof A !== "object") throw new Ws.ValidationError("Event", e$0)
    }
    di2.assertEventExists = fi2;

    function hi2(A) {
        if (!(0, $4A.isString)(A.type)) throw new Ws.ValidationError(".type", t$0)
    }
    di2.assertEventType = hi2;

    function gi2(A) {
        if (!(0, $4A.isString)(A.event)) throw new Ws.ValidationError(".event", t$0)
    }
    di2.assertTrackEventName = gi2;

    function ui2(A) {
        if (!(0, $4A.isPlainObject)(A.properties)) throw new Ws.ValidationError(".properties", e$0)
    }
    di2.assertTrackEventProperties = ui2;

    function mi2(A) {
        if (!(0, $4A.isPlainObject)(A.traits)) throw new Ws.ValidationError(".traits", e$0)
    }
    di2.assertTraits = mi2;

    function zt5(A) {
        if (fi2(A), hi2(A), A.type === "track") gi2(A), ui2(A);
        if (["group", "identify"].includes(A.type)) mi2(A);
        bi2(A)
    }
    di2.validateEvent = zt5
});
