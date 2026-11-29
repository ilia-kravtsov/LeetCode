var timeLimit = function(fn, t) {

    return async function(...args) {
        return new Promise((res, rej) => {
            const timer = setTimeout(() => {
                rej("Time Limit Exceeded");
            }, t)
            fn(...args)
                .then(result => res(result))
                .catch(e => rej(e))
                .finally(() => {
                    clearTimeout(timer)
                })
        })
    };
};