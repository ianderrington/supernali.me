"use client";

const stars = [
  { top: "10%", left: "20%", size: "w-1 h-1", delay: "" },
  { top: "15%", left: "80%", size: "w-1 h-1", delay: "delayed" },
  { top: "25%", left: "45%", size: "w-0.5 h-0.5", delay: "slow" },
  { top: "30%", left: "10%", size: "w-1 h-1", delay: "" },
  { top: "40%", left: "70%", size: "w-0.5 h-0.5", delay: "delayed" },
  { top: "55%", left: "25%", size: "w-1 h-1", delay: "slow" },
  { top: "65%", left: "85%", size: "w-0.5 h-0.5", delay: "" },
  { top: "75%", left: "50%", size: "w-1 h-1", delay: "delayed" },
  { top: "85%", left: "15%", size: "w-0.5 h-0.5", delay: "slow" },
  { top: "90%", left: "65%", size: "w-1 h-1", delay: "" },
];

export function StarField() {
  const getAnimation = (delay: string) => {
    switch (delay) {
      case "delayed":
        return "animate-twinkle-delayed";
      case "slow":
        return "animate-twinkle-slow";
      default:
        return "animate-twinkle";
    }
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {stars.map((star, i) => (
        <div
          key={i}
          className={`absolute ${star.size} bg-celestial-star rounded-full ${getAnimation(star.delay)}`}
          style={{ top: star.top, left: star.left }}
        />
      ))}
    </div>
  );
}
