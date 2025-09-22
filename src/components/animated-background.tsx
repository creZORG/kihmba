export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]">
      <div
        className="absolute -left-20 -top-20 h-40 w-40 animate-float rounded-full bg-primary/10"
        style={{ animationDuration: '12s' }}
      />
      <div
        className="absolute -right-16 top-1/2 h-48 w-48 animate-float rounded-full bg-accent/10"
        style={{ animationDuration: '10s', animationDelay: '2s' }}
      />
      <div
        className="absolute bottom-[-5rem] left-1/3 h-32 w-32 animate-float rounded-full bg-primary/5"
        style={{ animationDuration: '15s', animationDelay: '1s' }}
      />
      <div
        className="absolute bottom-10 right-10 h-24 w-24 animate-float rounded-lg bg-accent/5"
        style={{ animationDuration: '8s', animationDelay: '3s' }}
      />
    </div>
  );
}
