import { motion } from "framer-motion";









export function FadeInReveal({
  children,
  delay = 0,
  yOffset = 30,
  duration = 0.8,
  className = "",
  ...props
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}>
      
      {children}
    </motion.div>);

}