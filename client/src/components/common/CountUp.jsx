import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue } from "framer-motion";

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    animate(count, value, { duration: 1.6, ease: "easeOut" });
    return count.on("change", (latest) => setDisplay(Math.round(latest)));
  }, [count, inView, value]);

  return <strong ref={ref}>{display}{suffix}</strong>;
}

export default CountUp;
