class TimeLimitedCache {
    constructor() {
        this.storage = {};
    }

    set(key, value, duration) {
        key = String(key);
        if (!this.storage.hasOwnProperty(key) || !this.storage[key].isKeyValid) {
            this.storage[key] = {};
            this.storage[key].value = value;
            this.storage[key].duration = duration;
            this.storage[key].timer = setTimeout(() => {
                this.storage[key].isKeyValid = false;
                delete this.storage[key];
            }, duration)
            this.storage[key].isKeyValid = true;
            return false;
        } else {
            clearTimeout(this.storage[key].timer);
            delete this.storage[key].timer;

            this.storage[key].value = value;
            this.storage[key].duration = duration;

            this.storage[key].timer = setTimeout(() => {
                this.storage[key].isKeyValid = false;
                delete this.storage[key];
            }, this.storage[key].duration)

            return true;
        }
    }

    get(key) {
        key = String(key);
        if (this.storage.hasOwnProperty(key) && this.storage[key].isKeyValid) {
            return this.storage[key].value;
        } else {
            return -1;
        }
    }

    count() {
        const keys = Object.keys(this.storage);

        if (!keys.length) return 0;

        return keys.filter(key => this.storage[key].isKeyValid).length;
    }
}

const attempt1 = new TimeLimitedCache();
console.log(attempt1.set(1, 42, 500));
console.log(attempt1.set(1, 43, 500));
console.log(attempt1.set(2, 43, 500));
console.log(attempt1.get(1));
console.log(attempt1.count());

class TimeLimitedCache_2 {
    constructor() {
        this.storage = {};
    }

    set(key, value, duration) {
        const alreadyExists = Object.hasOwn(this.storage, key);

        if (alreadyExists) {
            clearTimeout(this.storage[key].timer);
        }

        const timer = setTimeout(() => {
            delete this.storage[key];
        }, duration);

        this.storage[key] = { value, timer };

        return alreadyExists;
    }

    get(key) {
        if (Object.hasOwn(this.storage, key)) {
            return this.storage[key].value;
        }

        return -1;
    }

    count() {
        return Object.keys(this.storage).length;
    }
}

class TimeLimitedCache_3 {
    constructor() {
        this.storage = new Map();
    }

    set(key, value, duration) {
        const now = Date.now();
        const existing = this.storage.get(key);

        const alreadyExists =
            existing !== undefined && existing.expiresAt > now;

        this.storage.set(key, {
            value,
            expiresAt: now + duration,
        });

        return alreadyExists;
    }

    get(key) {
        const entry = this.storage.get(key);

        if (entry === undefined) {
            return -1;
        }

        if (Date.now() >= entry.expiresAt) {
            this.storage.delete(key);
            return -1;
        }

        return entry.value;
    }

    count() {
        const now = Date.now();
        let count = 0;

        for (const [key, entry] of this.storage) {
            if (now < entry.expiresAt) {
                count++;
            } else {
                this.storage.delete(key);
            }
        }

        return count;
    }
}