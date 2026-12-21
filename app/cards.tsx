import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const activities = [
  "Building projects",
  "Learning new technologies",
  "Documenting my journey",
];
const lines = [
  <>
    <b>const</b> yeffry = {"{"}
  </>,
  <>
    {" "}
    role: <em>"Software Engineer"</em>,
  </>,
  <>
    {" "}
    status: <em>"CS Student"</em>,
  </>,
  "  currently: [",
  ...activities.map((text, i) => (
    <>
      {" "}
      <em>"{text}"</em>
      {i < 2 && ","}
    </>
  )),
  "  ],",
  <>
    {" "}
    curiosity: <b>Infinity</b>
  </>,
  "};",
];
const command = "yeffry --today";

export default function Cards() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(18);
  useEffect(() => {
    if (reduced) return;
    let timer: ReturnType<typeof setTimeout>;
    function tick(n: number) {
      setStep(n);
      timer = setTimeout(
        () => tick((n + 1) % 19),
        n < 14 ? 85 : n === 18 ? 12000 : 650,
      );
    }
    tick(0);
    return () => clearTimeout(timer);
  }, [reduced]);
  const frame = reduced ? 18 : step;
  return (
    <div className="stage" aria-hidden="true">
      <motion.div
        className="editor"
        animate={{ y: reduced ? 0 : [0, -7, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        <div className="filename">yeffry.ts</div>
        {lines.map((line, i) => (
          <div className="line" key={i}>
            {line}
          </div>
        ))}
      </motion.div>
      <motion.div
        className="terminal"
        animate={{ y: reduced ? 0 : [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <div>
          ~ <b>$</b> <span>{command.slice(0, frame)}</span>
          {frame <= 14 && <i />}
        </div>
        {activities.map(
          (text, i) =>
            frame >= 15 + i && (
              <div key={text}>
                {i === 2 ? (
                  <b>✓ {text.toLowerCase()}</b>
                ) : (
                  "→ " + text.toLowerCase()
                )}
              </div>
            ),
        )}
        {frame === 18 && (
          <div>
            ~ <b>$</b> <i />
          </div>
        )}
      </motion.div>
    </div>
  );
}
