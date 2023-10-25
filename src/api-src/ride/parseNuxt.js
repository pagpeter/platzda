export default (arr) => {
    const res = [];

    for (let i = 0; i < arr.length; i++) {
        const p = arr[i];
        if (typeof p === "object" && p && p.length === undefined) {
            // console.log(i, p);
            const tmp = {};
            Object.entries(p).forEach(([k, v]) => (tmp[k] = arr[v]));
            res.push(tmp);
        } else {
            // console.log(i, p);
        }
    }
    // console.log(res);
    // return res;

    const parsed = {
        wagen: res.find((r) => "wagentyp" in r),
    };

    console.log(parsed);
};
