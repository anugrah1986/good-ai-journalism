import shape from "@/assets/shape.png";

export function BackgroundShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <img src={shape} alt="" className="absolute -top-24 -left-24 w-[520px] opacity-70 animate-float-slow" />
      <img src={shape} alt="" className="absolute top-1/3 -right-40 w-[600px] opacity-60 animate-float-slow"
        style={{ animationDelay: "-6s", filter: "hue-rotate(40deg)" }} />
      <img src={shape} alt="" className="absolute bottom-0 left-1/3 w-[420px] opacity-50 animate-float-slow"
        style={{ animationDelay: "-12s", filter: "hue-rotate(-30deg)" }} />
    </div>
  );
}
