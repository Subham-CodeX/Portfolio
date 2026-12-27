export default function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="background-grid absolute inset-0" />

      <div
        className="
          absolute
          -right-40
          -top-40
          h-[500px]
          w-[500px]
          rounded-full
          bg-primary/[0.045]
          blur-[150px]
        "
      />

      <div
        className="
          absolute
          -bottom-40
          -left-40
          h-[450px]
          w-[450px]
          rounded-full
          bg-primary/[0.035]
          blur-[140px]
        "
      />
    </div>
  );
}
