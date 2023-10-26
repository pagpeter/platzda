const uuid = require("uuid");
export default {
    uuid: () => uuid.v4(),
    isUpper: (i) => i === i.toUpperCase(),
    parseUnix: (i) => new Date(i) - 0,
    formatTime: (i) => {
        const date = new Date(i);
        const year = date.getFullYear();
        const month = ("0" + (date.getMonth() + 1)).slice(-2); // Months are zero-based
        const day = ("0" + date.getDate()).slice(-2);
        const hours = ("0" + date.getHours()).slice(-2);
        const minutes = ("0" + date.getMinutes()).slice(-2);
        const seconds = ("0" + date.getSeconds()).slice(-2);
        const formattedDate = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
        return formattedDate;
    },
    choice: (i) => i[Math.floor(Math.random() * i.length)],
};
