import { useEffect } from "react";
import type { Container } from "@tsparticles/engine";

async function init() {
  const [{ tsParticles }, { loadSlim }] = await Promise.all([
    import("@tsparticles/engine"),
    import("@tsparticles/slim"),
  ]);
  await loadSlim(tsParticles);
  return tsParticles;
}
let engine: ReturnType<typeof init> | undefined;

export default function Particles() {
  useEffect(() => {
    let disposed = false;
    let instance: Container | undefined;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => (media.matches ? instance?.pause() : instance?.play());
    engine ??= init();
    engine
      .then(async (api) => {
        if (disposed) return;
        instance = await api.load({
          id: "particles",
          options: {
            fullScreen: { enable: false },
            fpsLimit: 40,
            particles: {
              number: { value: innerWidth < 760 ? 26 : 82 },
              color: { value: "#9fb5d5" },
              opacity: { value: 0.42 },
              size: { value: { min: 0.6, max: 1.4 } },
              links: {
                enable: true,
                distance: innerWidth < 760 ? 104 : 145,
                color: "#879fc5",
                opacity: 0.16,
                width: 1,
              },
              move: { enable: true, speed: 0.38 },
            },
            interactivity: {
              detectsOn: "window",
              events: { onHover: { enable: !media.matches, mode: "grab" } },
              modes: { grab: { distance: 155, links: { opacity: 0.38 } } },
            },
          },
        });
        if (disposed) instance?.destroy();
        else update();
      })
      .catch(console.error);
    media.addEventListener("change", update);
    return () => {
      disposed = true;
      media.removeEventListener("change", update);
      instance?.destroy();
    };
  }, []);
  return <div id="particles" aria-hidden="true" />;
}
