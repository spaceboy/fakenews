class Version {

    static #parsePrimary (version) {
        let a = version.split(".");
        switch (a.length) {
            case 3:
                break;
            case 1:
                a.push(0);
            case 2:
                a.push(0);
                break;
            default:
                a = a.slice(-3);
        }
        Each.for(a).do((n, i) => {
            a[i] = parseInt(n);
        });
        return a;
    }

    static parseVersion (version) {
        return Version.#parsePrimary(version);
    }

    static matchExact (expected, actual) {

    }

    static match (expected, actual) {
        return;
    }
}