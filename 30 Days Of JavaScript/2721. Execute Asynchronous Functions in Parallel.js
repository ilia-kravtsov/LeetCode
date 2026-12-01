function promiseAll(functions) {
    return new Promise((resolve, reject) => {
        let results = new Array(functions.length);
        let done = 0;

        if (functions.length === 0) {
            resolve([]);
            return;
        }

        for (let i = 0; i < functions.length; i++) {
            functions[i]().then(res => {
                results[i] = res;
                done++;
                if (done === functions.length) {
                    resolve(results);
                }
            }).catch(reject);
        }
    })
};

async function runTests() {
    console.log("Тест 1:");
    console.log("resolved:", await promiseAll([
        () => new Promise(r => setTimeout(() => r(5), 200))
    ]));

    console.log("Тест 2:");
    try {
        await promiseAll([
            () => new Promise(r => setTimeout(() => r(1), 200)),
            () => new Promise((_, rej) => setTimeout(() => rej("Error"), 100))
        ]);
    } catch (err) {
        console.log("rejected:", err);
    }

    console.log("Тест 3:");
    console.log("resolved:", await promiseAll([
        () => new Promise(r => setTimeout(() => r(4), 50)),
        () => new Promise(r => setTimeout(() => r(10), 150)),
        () => new Promise(r => setTimeout(() => r(16), 100))
    ]));

    console.log("Тест 4:");
    console.log("resolved:", await promiseAll([]));

    console.log("Тест 5:");
    try {
        await promiseAll([() => Promise.reject("boom")]);
    } catch (err) {
        console.log("rejected:", err);
    }
}

runTests();