function seB(A) {
    return {
        type: A.type,
        message: A.message,
        code: A.code,
        defaultPrevented: A.defaultPrevented,
        cancelable: A.cancelable,
        timeStamp: A.timeStamp
    }
}

