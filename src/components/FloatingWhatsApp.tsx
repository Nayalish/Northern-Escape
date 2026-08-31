"use client";

import { motion } from "framer-motion";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/923102114175"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1, y: -4 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white always-light shadow-[0_4px_18px_rgba(37,211,102,0.45)] hover:shadow-[0_6px_24px_rgba(37,211,102,0.6)] focus:outline-none transition-shadow duration-300"
      aria-label="Chat on WhatsApp"
    >
      <svg
        className="w-7 h-7 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.66.986 3.284 1.447 4.96 1.448 5.432 0 9.855-4.387 9.858-9.78.002-2.613-1.006-5.07-2.842-6.909C16.829 2.075 14.387.162 11.83.162c-5.433 0-9.857 4.386-9.86 9.782-.001 1.838.502 3.626 1.457 5.205L2.43 21.05l5.96-1.566zM17.51 14.6c-.3-.15-1.782-.88-2.062-.982-.28-.1-.486-.15-.69.15-.204.3-.79.982-.97 1.18-.18.2-.36.226-.66.076-.3-.15-1.27-.47-2.42-1.493-.89-.797-1.493-1.783-1.67-2.083-.173-.3-.02-.462.13-.61.135-.13.3-.35.45-.524.15-.173.2-.3.3-.5.1-.2.05-.375-.025-.526-.075-.15-.69-1.662-.947-2.28-.25-.6-.5-.52-.69-.53-.18-.01-.387-.01-.59-.01-.2 0-.53.075-.81.375-.27.3-1.04 1.016-1.04 2.478s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.09 4.494.71.308 1.264.49 1.696.628.71.226 1.36.194 1.872.118.57-.085 1.782-.73 2.03-1.433.25-.7.25-1.3.17-1.43-.07-.15-.28-.227-.58-.377z" />
      </svg>
    </motion.a>
  );
}
