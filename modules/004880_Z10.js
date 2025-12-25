class Z10 {
    get id() {
        return this._id
    }
    set id(A) {
        this._id = A
    }
    get idType() {
        return this._idType
    }
    set idType(A) {
        this._idType = A
    }
    constructor(A) {
        let Q = A?.userAssignedClientId,
            B = A?.userAssignedResourceId,
            G = A?.userAssignedObjectId;
        if (Q) {
            if (B || G) throw FW(tn);
            this.id = Q, this.idType = jX.USER_ASSIGNED_CLIENT_ID
        } else if (B) {
            if (Q || G) throw FW(tn);
            this.id = B, this.idType = jX.USER_ASSIGNED_RESOURCE_ID
        } else if (G) {
            if (Q || B) throw FW(tn);
            this.id = G, this.idType = jX.USER_ASSIGNED_OBJECT_ID
        } else this.id = $kB, this.idType = jX.SYSTEM_ASSIGNED
    }
}
