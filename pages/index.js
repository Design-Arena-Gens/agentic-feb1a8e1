import Head from 'next/head';

const promptText = `Portrait of a young writer seated at an artisan desk, fingertips dancing across a glossy chocolate keyboard that glistens under warm ambient lighting. Cocoa swirls form the keycaps, releasing soft wisps of cocoa dust with every keystroke. Her notebook overflows with whimsical sketches of confectionery cities, and the room is filled with pastel wrappers, golden foil, and beams of late afternoon sunlight. Capture a dreamy, cinematic atmosphere with rich browns, caramel highlights, and a shallow depth of field that focuses on her expressive eyes and the melting chocolate keys.`;

export default function Home() {
  return (
    <>
      <Head>
        <title>Chocolate Keyboard Muse</title>
        <meta
          name="description"
          content="Creative prompt featuring a girl writing on a chocolate keyboard."
        />
      </Head>
      <main className="hero">
        <section className="card">
          <h1>Chocolate Keyboard Muse</h1>
          <p className="subtitle">
            Use this vivid prompt to inspire AI art, storytelling, or illustration.
          </p>
          <pre>{promptText}</pre>
        </section>
      </main>
    </>
  );
}
