"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";

/** Renders **marked** parts of a sentence in bold, with a highlighter line that draws itself in once. */
export default function Emphasis({ text }: { text: string }) {
  return text.split("**").map((part, index) =>
    index % 2 ? (
      <motion.strong
        key={index}
        className="marked"
        initial={{ "--drawn": "0%" }}
        whileInView={{ "--drawn": "100%" }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {part}
      </motion.strong>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
