import { motion } from "motion/react";

export function RegisterBotanicalComposition() {
  return (
    <div
      className="relative w-full flex-1 min-h-[175px] sm:min-h-[210px] lg:min-h-[340px] overflow-hidden select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle editorial divider line bridging the copy to the botanical field */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="mx-8 sm:mx-10 h-px bg-[#F5F2EA]/15 flex items-center"
      >
        <span className="w-8 h-[2px] bg-[#C4775B] rounded-full" />
      </motion.div>

      {/* Large translucent organic circles & subtle curved shapes */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          scale: [1, 1.035, 1],
          x: [0, 5, 0],
        }}
        transition={{
          opacity: { duration: 0.8, ease: "easeOut" },
          scale: { duration: 11, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 11, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -bottom-24 -left-16 w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-[#244235]/65"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{
          opacity: 1,
          scale: [1, 1.04, 1],
          y: [0, -6, 0],
        }}
        transition={{
          opacity: { duration: 0.9, delay: 0.1, ease: "easeOut" },
          scale: { duration: 13, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 13, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -bottom-20 right-[-3.5rem] w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-[#43715E]/35"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          y: [0, 5, 0],
        }}
        transition={{
          opacity: { duration: 0.85, delay: 0.2, ease: "easeOut" },
          y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-[34%] w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-[#C4775B]/[0.16]"
      />

      {/* Overlapping curved arches & minimal geometric rings */}
      <motion.svg
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMax slice"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        {/* Soft overlapping organic arch */}
        <path
          d="M-20 360C-20 232 82 132 210 132C338 132 440 232 440 360H-20Z"
          fill="#264438"
          fillOpacity="0.48"
        />
        <path
          d="M92 360C92 260 172 180 272 180C372 180 452 260 452 360H92Z"
          fill="#F5F2EA"
          fillOpacity="0.06"
        />
        <path
          d="M170 360C170 288 228 230 300 230C372 230 430 288 430 360H170Z"
          fill="#C4775B"
          fillOpacity="0.14"
        />
      </motion.svg>

      {/* Minimal geometric concentric arcs & fine dots (never clipped vertically) */}
      <motion.svg
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMax meet"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        <circle
          cx="282"
          cy="196"
          r="94"
          stroke="#F5F2EA"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <circle
          cx="282"
          cy="196"
          r="62"
          stroke="#D9D3C7"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="198" cy="148" r="3" fill="#C4775B" fillOpacity="0.85" />
        <circle cx="364" cy="152" r="2.2" fill="#F5F2EA" fillOpacity="0.45" />
        <path
          d="M96 108L100 112L96 116L92 112Z"
          fill="#C4775B"
          fillOpacity="0.65"
        />
      </motion.svg>

      {/* Primary delicate botanical branch (gentle floating sway) */}
      <motion.svg
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMax meet"
        initial={{ opacity: 0, y: 14 }}
        animate={{
          opacity: 1,
          y: [0, -5, 0],
          rotate: [0, 0.8, 0],
        }}
        transition={{
          opacity: { duration: 0.75, delay: 0.2 },
          y: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ originX: "20%", originY: "95%" }}
      >
        {/* Main sweeping botanical stem */}
        <path
          d="M54 366C92 276 164 188 264 106"
          stroke="#F5F2EA"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeOpacity="0.52"
        />
        {/* Fine secondary offshoot */}
        <path
          d="M138 232C176 226 210 214 246 190"
          stroke="#D9D3C7"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeOpacity="0.38"
        />

        {/* Botanical leaves along main stem */}
        <path
          d="M84 308C58 282 54 246 72 222C94 246 98 280 84 308Z"
          fill="#F5F2EA"
          fillOpacity="0.22"
        />
        <path
          d="M104 282C136 286 166 270 180 242C148 238 118 254 104 282Z"
          fill="#C4775B"
          fillOpacity="0.52"
        />
        <path
          d="M136 234C112 210 112 176 130 154C150 176 152 208 136 234Z"
          fill="#F5F2EA"
          fillOpacity="0.28"
        />
        <path
          d="M174 190C204 192 232 178 244 152C214 150 188 164 174 190Z"
          fill="#3E6C58"
          fillOpacity="0.85"
          stroke="#F5F2EA"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <path
          d="M204 158C186 138 188 110 206 92C222 112 220 138 204 158Z"
          fill="#C4775B"
          fillOpacity="0.45"
        />
        <path
          d="M234 130C256 128 276 116 284 96C262 96 244 108 234 130Z"
          fill="#F5F2EA"
          fillOpacity="0.26"
        />
        {/* Delicate line-art leaf veins */}
        <path
          d="M104 282C132 270 156 258 174 246"
          stroke="#F5F2EA"
          strokeWidth="0.9"
          strokeOpacity="0.4"
          strokeLinecap="round"
        />
        <path
          d="M136 234C133 206 132 182 131 162"
          stroke="#F5F2EA"
          strokeWidth="0.9"
          strokeOpacity="0.32"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Secondary fine botanical line-art sprig on right (counter-sway) */}
      <motion.svg
        viewBox="0 0 460 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMax meet"
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: 1,
          y: [0, 4, 0],
          rotate: [0, -1.1, 0],
        }}
        transition={{
          opacity: { duration: 0.85, delay: 0.3 },
          y: { duration: 8.5, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 8.5, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ originX: "82%", originY: "96%" }}
      >
        <path
          d="M366 364C352 302 332 246 300 198"
          stroke="#D9D3C7"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeOpacity="0.42"
        />
        <path
          d="M352 312C326 304 308 286 304 264C328 272 346 290 352 312Z"
          stroke="#F5F2EA"
          strokeWidth="1.1"
          strokeOpacity="0.32"
        />
        <path
          d="M338 272C360 264 378 246 382 224C360 232 344 250 338 272Z"
          fill="#D9D3C7"
          fillOpacity="0.18"
        />
        <path
          d="M320 234C302 224 292 206 294 188C312 198 322 214 320 234Z"
          fill="#C4775B"
          fillOpacity="0.4"
        />
        <circle cx="298" cy="186" r="4" fill="#F5F2EA" fillOpacity="0.35" />
      </motion.svg>
    </div>
  );
}
