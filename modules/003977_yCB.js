var yCB = ({
    headers: A,
    body: Q
}) => {
    return {
        bodyHeaders: {
            "content-type": "application/json"
        },
        body: JSON.stringify(Q)
    }
};
