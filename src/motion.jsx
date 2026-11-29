import { Fragment } from "react";
import { motion } from "motion/react";

export const ease = [0.22, 1, 0.36, 1];

/** Fait apparaître son contenu en fondu + glissement quand il entre à l'écran. */
export function Reveal({ children, delay = 0, y = 40, as = "div", className, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Apparition au chargement de la page (sans attendre le défilement). */
export function FadeIn({ children, delay = 0, y = 24, as = "div", className, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Titre qui apparaît lettre par lettre, avec un léger flou. */
export function SplitText({ text, delay = 0, stagger = 0.035, className, as = "h1" }) {
  const Tag = motion[as];
  const words = text.split(" ");
  let index = 0;
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, w) => (
        <Fragment key={w}>
        <span className="split-word" aria-hidden="true">
          {[...word].map((char) => {
            const i = index++;
            return (
              <motion.span
                key={i}
                className="split-char"
                initial={{ opacity: 0, y: "0.5em", filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease, delay: delay + i * stagger }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
        {w < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
