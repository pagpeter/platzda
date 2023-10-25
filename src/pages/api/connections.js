const Search = require("../../api-src/search/index").default;
const s = new Search();

export default async function handler(req, res) {
    const { from, to } = req.query;
    if (!from || !to) return res.status(403).json({ error: "no query!" });
    const r = await s.connections(from, to, Date.now());
    res.status(200).json(r);
}
