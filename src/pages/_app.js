import "@/styles/globals.css";
import Head from "next/head";

export default function App({ Component, pageProps }) {
    return (
        <>
            <Head>
                <title>Platz? Da!</title>
                <meta
                    name="description"
                    content="Finde einen freien Platz im Zug, und spar dir die Ticketreservierung"
                    key="desc"
                />
                <meta name="keywords" content="Zugreservierung, Zugplatz, Zugplätze" />
                <meta name="viewport" content="width = device-width"></meta>
                <meta charset="utf-8"></meta>
            </Head>
            <Component {...pageProps} />
        </>
    );
}
