import Controls from "./Controls";

export const metadata = { title: "Teste da roda 3D", robots: { index: false, follow: false } };

export default function TestPage() {
  return (
    <main className="mx-auto max-w-2xl px-gutter py-8">
      <h1>Teste da roda 3D</h1>
      <p className="mt-2 text-on-surface-variant">Com movimento reduzido ou sem WebGL, a roda permanece estática.</p>
      <Controls />
    </main>
  );
}
