var iX1 = U((OcZ, Xb2) => {
    Xb2.exports = lX1;
    var Vd5 = 1,
        Hd5 = 3,
        Dd5 = 4,
        Fd5 = 5,
        Ed5 = 7,
        zd5 = 8,
        Cd5 = 9,
        $d5 = 11,
        Ud5 = 12,
        wd5 = 13,
        qd5 = 14,
        Nd5 = 15,
        Ld5 = 17,
        Od5 = 18,
        Md5 = 19,
        Rd5 = 20,
        _d5 = 21,
        jd5 = 22,
        Td5 = 23,
        Pd5 = 24,
        Sd5 = 25,
        xd5 = [null, "INDEX_SIZE_ERR", null, "HIERARCHY_REQUEST_ERR", "WRONG_DOCUMENT_ERR", "INVALID_CHARACTER_ERR", null, "NO_MODIFICATION_ALLOWED_ERR", "NOT_FOUND_ERR", "NOT_SUPPORTED_ERR", "INUSE_ATTRIBUTE_ERR", "INVALID_STATE_ERR", "SYNTAX_ERR", "INVALID_MODIFICATION_ERR", "NAMESPACE_ERR", "INVALID_ACCESS_ERR", null, "TYPE_MISMATCH_ERR", "SECURITY_ERR", "NETWORK_ERR", "ABORT_ERR", "URL_MISMATCH_ERR", "QUOTA_EXCEEDED_ERR", "TIMEOUT_ERR", "INVALID_NODE_TYPE_ERR", "DATA_CLONE_ERR"],
        yd5 = [null, "INDEX_SIZE_ERR (1): the index is not in the allowed range", null, "HIERARCHY_REQUEST_ERR (3): the operation would yield an incorrect nodes model", "WRONG_DOCUMENT_ERR (4): the object is in the wrong Document, a call to importNode is required", "INVALID_CHARACTER_ERR (5): the string contains invalid characters", null, "NO_MODIFICATION_ALLOWED_ERR (7): the object can not be modified", "NOT_FOUND_ERR (8): the object can not be found here", "NOT_SUPPORTED_ERR (9): this operation is not supported", "INUSE_ATTRIBUTE_ERR (10): setAttributeNode called on owned Attribute", "INVALID_STATE_ERR (11): the object is in an invalid state", "SYNTAX_ERR (12): the string did not match the expected pattern", "INVALID_MODIFICATION_ERR (13): the object can not be modified in this way", "NAMESPACE_ERR (14): the operation is not allowed by Namespaces in XML", "INVALID_ACCESS_ERR (15): the object does not support the operation or argument", null, "TYPE_MISMATCH_ERR (17): the type of the object does not match the expected type", "SECURITY_ERR (18): the operation is insecure", "NETWORK_ERR (19): a network error occurred", "ABORT_ERR (20): the user aborted an operation", "URL_MISMATCH_ERR (21): the given URL does not match another URL", "QUOTA_EXCEEDED_ERR (22): the quota has been exceeded", "TIMEOUT_ERR (23): a timeout occurred", "INVALID_NODE_TYPE_ERR (24): the supplied node is invalid or has an invalid ancestor for this operation", "DATA_CLONE_ERR (25): the object can not be cloned."],
        Jb2 = {
            INDEX_SIZE_ERR: Vd5,
            DOMSTRING_SIZE_ERR: 2,
            HIERARCHY_REQUEST_ERR: Hd5,
            WRONG_DOCUMENT_ERR: Dd5,
            INVALID_CHARACTER_ERR: Fd5,
            NO_DATA_ALLOWED_ERR: 6,
            NO_MODIFICATION_ALLOWED_ERR: Ed5,
            NOT_FOUND_ERR: zd5,
            NOT_SUPPORTED_ERR: Cd5,
            INUSE_ATTRIBUTE_ERR: 10,
            INVALID_STATE_ERR: $d5,
            SYNTAX_ERR: Ud5,
            INVALID_MODIFICATION_ERR: wd5,
            NAMESPACE_ERR: qd5,
            INVALID_ACCESS_ERR: Nd5,
            VALIDATION_ERR: 16,
            TYPE_MISMATCH_ERR: Ld5,
            SECURITY_ERR: Od5,
            NETWORK_ERR: Md5,
            ABORT_ERR: Rd5,
            URL_MISMATCH_ERR: _d5,
            QUOTA_EXCEEDED_ERR: jd5,
            TIMEOUT_ERR: Td5,
            INVALID_NODE_TYPE_ERR: Pd5,
            DATA_CLONE_ERR: Sd5
        };

    function lX1(A) {
        Error.call(this), Error.captureStackTrace(this, this.constructor), this.code = A, this.message = yd5[A], this.name = xd5[A]
    }
    lX1.prototype.__proto__ = Error.prototype;
    for (ZvA in Jb2) cX1 = {
        value: Jb2[ZvA]
    }, Object.defineProperty(lX1, ZvA, cX1), Object.defineProperty(lX1.prototype, ZvA, cX1);
    var cX1, ZvA
});
