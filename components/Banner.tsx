import { motion } from "framer-motion";
import Computer3D from "./Computer3D";

const Banner = () => {
  return (
    <section
      id="home"
      className="max-w-contentContainer mx-auto py-10 mdl:py-24 flex flex-col lgl:flex-row lgl:items-center gap-10 lgl:gap-8 mdl:px-10 xl:px-4"
    >
      <div className="flex flex-col gap-4 lgl:gap-8 flex-1 min-w-0">
        <motion.h3
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-lg font-titleFont tracking-wide text-textGreen"
        >
          Hi, My Name is
        </motion.h3>
        <motion.h1
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-4xl lgl:text-6xl font-titleFont font-semibold flex flex-col"
        >
          Usama Jawad
          <span className="text-textDark mt-2 lgl:mt-4 text-2xl lgl:text-3xl">
            Full Stack Developer | React, Next.js, Node.js & NestJS
          </span>
        </motion.h1>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-base md:max-w-[650px] text-textDark font-medium"
        >
          Full Stack Developer with 5 years of experience building end-to-end
          web applications. Specializing in React.js, Next.js, Vue.js, Angular,
          Node.js, Express, NestJS, FastAPI, and PHP. Strong expertise in
          PostgreSQL, MySQL, MongoDB, Redis, GraphQL, REST APIs, and cloud
          platforms like AWS, GCP, and Vercel.{" "}
        </motion.p>
        <a
          href="https://github.com/usama216"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Usama Jawad GitHub projects"
        >
          <motion.button
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="w-52 h-14 text-sm font-titleFont border border-textGreen rounded-md text-textGreen tracking-wide hover:bg-hoverColor duration-300"
          >
            Check out my project!
          </motion.button>
        </a>
      </div>

      <div className="flex-1 flex justify-center lgl:justify-end items-center py-6 lgl:py-0">
        <Computer3D />
      </div>
    </section>
  );
};

export default Banner;
