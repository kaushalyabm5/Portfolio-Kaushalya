
"use client";

import { useSystemMode } from "@/context/ModeContext";

const tools = [
  { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26" },
  { name: "CSS3", icon: "https://cdn.simpleicons.org/css/663399" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
  { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF" },
  { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/5FA04E" },
  { name: "Express.js", icon: "https://cdn.simpleicons.org/express/FFFFFF" },
  { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/3FCF8E" },
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
  { name: "Claude", icon: "https://cdn.simpleicons.org/claude/D97757" },
  {
  name: "ChatGPT",
  icon: "https://companieslogo.com/img/orig/chatgpt.D-fb522938.png?t=1737172982",
},
  { name: "Gemini", icon: "https://cdn.simpleicons.org/googlegemini/8E75B2" },
  {
  name: "VS Code",
  icon: "https://iconape.com/wp-content/files/ie/112455/png/visual-studio-code-1.png",
},
];

export default function ToolsSection() {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  const accent = isKernel ? "#00ff88" : "#7dd3fc";

  return (
    <section
      id="tools"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="relative mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
            Tools I Use
          </h2>
        </div>

        {/* Tools Grid */}
        <div
          className="grid grid-cols-3 gap-0 sm:grid-cols-4 md:grid-cols-5"
          style={{
            background: "transparent",
          }}
        >
          {tools.map((tool, index) => (
            <div
              key={tool.name}
              className="group relative flex min-h-[112px] flex-col items-center justify-center gap-3 bg-transparent px-2 py-5 transition-colors duration-200 hover:bg-black sm:min-h-[125px] sm:py-6"
              style={{
                borderRight:
                  (index + 1) % 5 !== 0
                    ? `1px solid ${accent}35`
                    : "none",

                borderBottom:
                  index < tools.length - 5
                    ? `1px solid ${accent}35`
                    : "none",
              }}
            >
              {/* Logo */}
              <div className="relative flex h-10 w-10 items-center justify-center sm:h-12 sm:w-12">
                <img
                  src={tool.icon}
                  alt={`${tool.name} logo`}
                  loading="lazy"
                  className="relative z-10 h-8 w-8 object-contain drop-shadow-lg sm:h-9 sm:w-9"
                />
              </div>

              {/* Tool Name */}
              <span className="relative z-10 text-center text-[10px] font-semibold tracking-wide text-neutral-400 sm:text-xs">
                {tool.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
