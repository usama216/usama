import { motion } from "framer-motion";

const Computer3D = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.9 }}
      className="relative w-full max-w-[560px] mx-auto lgl:mx-0 select-none pointer-events-none"
      aria-hidden
    >
      {/* Soft glow behind the computer */}
      <div className="absolute inset-0 -z-10 blur-3xl opacity-40 bg-[radial-gradient(circle_at_center,rgba(100,255,218,0.35),transparent_65%)]" />

      <motion.div
        animate={{ y: [0, -14, 0], rotateZ: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
        style={{ perspective: "1400px" }}
      >
        <div
          className="relative mx-auto w-[360px] sm:w-[440px] lgl:w-[480px] h-[290px] sm:h-[350px] lgl:h-[380px]"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(18deg) rotateY(-28deg) rotateZ(4deg)",
          }}
        >
          {/* Monitor back */}
          <div
            className="absolute left-[12%] top-0 w-[76%] h-[62%] rounded-t-lg bg-[#112240] border border-textGreen/20"
            style={{
              transform: "translateZ(-18px)",
              boxShadow: "0 0 50px rgba(100,255,218,0.1)",
            }}
          />

          {/* Monitor front / screen bezel */}
          <div
            className="absolute left-[10%] top-0 w-[80%] h-[64%] rounded-lg bg-[#0d1b2e] border border-textGreen/30 overflow-hidden"
            style={{
              transform: "translateZ(0px)",
              boxShadow:
                "0 24px 48px rgba(2,12,27,0.55), inset 0 0 0 1px rgba(100,255,218,0.08)",
            }}
          >
            {/* Top bar */}
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-textGreen/15 bg-[#0A192F]/90">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              <span className="ml-3 text-[11px] sm:text-xs text-textDark font-mono tracking-wider">
                usama@dev:~
              </span>
            </div>

            {/* Code / terminal content */}
            <div className="px-4 py-3.5 font-mono text-[11px] sm:text-[13px] leading-relaxed space-y-1.5">
              <p>
                <span className="text-textGreen">const</span>{" "}
                <span className="text-textLight">dev</span>{" "}
                <span className="text-textDark">=</span>{" "}
                <span className="text-[#ffa657]">{"{"}</span>
              </p>
              <p className="pl-4">
                <span className="text-[#79c0ff]">name</span>
                <span className="text-textDark">:</span>{" "}
                <span className="text-[#a5d6ff]">&quot;Usama Jawad&quot;</span>
                <span className="text-textDark">,</span>
              </p>
              <p className="pl-4">
                <span className="text-[#79c0ff]">role</span>
                <span className="text-textDark">:</span>{" "}
                <span className="text-[#a5d6ff]">
                  &quot;Full Stack Dev&quot;
                </span>
                <span className="text-textDark">,</span>
              </p>
              <p className="pl-4">
                <span className="text-[#79c0ff]">stack</span>
                <span className="text-textDark">:</span>{" "}
                <span className="text-[#a5d6ff]">
                  [&quot;React&quot;, &quot;Node&quot;]
                </span>
                <span className="text-textDark">,</span>
              </p>
              <p>
                <span className="text-[#ffa657]">{"}"}</span>
                <span className="text-textDark">;</span>
              </p>
              <p className="pt-1.5">
                <span className="text-textGreen">$</span>{" "}
                <span className="text-textLight">npm run build</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-2 h-3.5 ml-1 align-middle bg-textGreen"
                />
              </p>
            </div>

            {/* Screen glow overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-textGreen/5 via-transparent to-transparent" />
          </div>

          {/* Monitor right side face */}
          <div
            className="absolute top-0 w-[18px] h-[64%] bg-[#162a45] border-r border-textGreen/10"
            style={{
              left: "calc(90% - 1px)",
              transformOrigin: "left center",
              transform: "rotateY(90deg)",
            }}
          />

          {/* Stand neck */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-[62%] w-[24px] h-[36px] bg-gradient-to-b from-[#1a2f4a] to-[#112240] border-x border-textGreen/15"
            style={{ transform: "translateZ(-4px)" }}
          />

          {/* Stand base */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-[74%] w-[120px] h-[14px] rounded-full bg-[#112240] border border-textGreen/20"
            style={{
              transform: "translateZ(-6px) rotateX(70deg)",
              boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
            }}
          />

          {/* Desk / keyboard plate */}
          <div
            className="absolute left-[5%] top-[82%] w-[90%] h-[56px] rounded-md bg-[#0d1b2e] border border-textGreen/20"
            style={{
              transform: "translateZ(10px) rotateX(75deg)",
              boxShadow: "0 14px 32px rgba(2,12,27,0.5)",
            }}
          >
            {/* Keyboard keys hint */}
            <div className="absolute inset-x-4 top-3 grid grid-cols-10 gap-1 opacity-60">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="h-1.5 rounded-[1px] bg-textGreen/25"
                />
              ))}
            </div>
          </div>

          {/* Mouse */}
          <div
            className="absolute right-[8%] top-[88%] w-[28px] h-[18px] rounded-full bg-[#112240] border border-textGreen/25"
            style={{
              transform: "translateZ(22px) rotateX(70deg)",
              boxShadow: "0 8px 14px rgba(0,0,0,0.35)",
            }}
          />
        </div>
      </motion.div>

      {/* Floating particles */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-textGreen/70"
          style={{
            left: `${20 + i * 28}%`,
            top: `${15 + i * 18}%`,
          }}
          animate={{ y: [0, -18, 0], opacity: [0.3, 0.9, 0.3] }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.6,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.div>
  );
};

export default Computer3D;
