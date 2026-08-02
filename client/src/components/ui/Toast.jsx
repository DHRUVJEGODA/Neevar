import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { useToast } from "../../context/ToastContext";

function Toast() {
  const { toast } = useToast();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          className="toast"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          <BadgeCheck size={17} /> {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Toast;
