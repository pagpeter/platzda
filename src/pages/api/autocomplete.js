const Search = require("../../api-src/search/index").default;
const s = new Search();

export default async function handler(req, res) {
    const q = req.query.q;
    if (!q) return res.status(403).json({ error: "no query!" });
    const r = await s.autocomplete(q);
    res.status(200).json({ error: null, result: r });
}
