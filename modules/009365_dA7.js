function dA7(A) {
    let Q = A.messages[0];
    return {
        type: "collapsed_read_search",
        searchCount: A.searchCount,
        readCount: A.readCount,
        messages: A.messages,
        displayMessage: Q,
        uuid: `collapsed-${Q.uuid}`,
        timestamp: Q.timestamp
    }
}

