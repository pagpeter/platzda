import utils from "../../api-src/utils.js";

export default function Connection({ c, onClick }) {
    return (
        <div
            className={`bg-green-800 hover:bg-green-700 rounded shadow-xl w-full p-5`}
            key={c?.actualStartTime + c?.actualStartTime}
            onClick={onClick}
        >
            <h1 className={`text-xl`}>Um {utils.cleanTime(c?.startTime)} Uhr</h1>
            <h2>· {c?.changesRequired === 0 ? "Kein Mal" : `${c?.changesRequired}x`} umsteigen</h2>
            <h2>· Auf Gleis {c?.parts?.[0]?.stops?.[0]?.platform}</h2>
            <h2>· Mit: {c?.parts?.map((e) => e?.vehicle).join(", ")}</h2>
            <h2>· Ankunft um {utils.cleanTime(c?.actualEndTime)}</h2>
        </div>
    );
}
