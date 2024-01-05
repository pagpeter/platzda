const removeFromArr = (arr, removeIndex) => {
    arr.splice(removeIndex, 1);
};

const getData = (data, pos, handled) => {
    const out = data[pos];
    handled.push(pos);
    if (!out) return out;
    if (typeof out !== "object") return out;
    if (out?.length /* Array */) return out.map((d) => getData(data, d, handled));
    else {
        let tmp = {};
        Object.entries(out).forEach(([key, value]) => {
            tmp[key] = getData(data, value, handled);
        });
        return tmp;
    }
};

export default (data) => {
    const output = {};
    let handled = [];
    for (let i = 0; i < data.length; i++) {
        if (i === 0 || !data[i] || handled.includes(i)) continue;
        console.log(`[${i}] -> ${JSON.stringify(data[i])}`);
        const current = data[i];
        if (typeof current !== "object") continue;

        Object.entries(current).forEach(([field, pos]) => {
            output[field] = getData(data, pos, handled);
            console.log(output[field]);
        });
    }

    return output;
    console.log(JSON.stringify(output, null, " "));
};
