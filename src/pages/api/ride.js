import Ride from "../../api-src/ride";

export default async function handler(req, res) {
    try {
        const connection = req.body;
        const ride = new Ride(connection);
        const seats = await ride.getSeats();

        res.status(200).json(seats);
    } catch (e) {
        res.status(500).json({ error: e });
    }
}
