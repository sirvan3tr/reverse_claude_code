var Sp1 = O(() => {
    $g = {
        fromJSON(A) {
            return {
                account_id: Pp1(A.account_id) ? globalThis.Number(A.account_id) : 0,
                organization_uuid: Pp1(A.organization_uuid) ? globalThis.String(A.organization_uuid) : "",
                account_uuid: Pp1(A.account_uuid) ? globalThis.String(A.account_uuid) : ""
            }
        },
        toJSON(A) {
            let Q = {};
            if (A.account_id !== void 0) Q.account_id = Math.round(A.account_id);
            if (A.organization_uuid !== void 0) Q.organization_uuid = A.organization_uuid;
            if (A.account_uuid !== void 0) Q.account_uuid = A.account_uuid;
            return Q
        },
        create(A) {
            return $g.fromPartial(A ?? {})
        },
        fromPartial(A) {
            let Q = sa8();
            return Q.account_id = A.account_id ?? 0, Q.organization_uuid = A.organization_uuid ?? "", Q.account_uuid = A.account_uuid ?? "", Q
        }
    }
});

