import Button from "./ui/Button";

interface HeroProps {
  heading: string;
}

export default function Hero({ heading }: HeroProps) {
  return (
    <div className="p-15 gap-20 flex flex-col items-center">
      <h1>{heading}</h1>
      <h2>Full Stack Engineer</h2>
      <div className="flex gap-10">
        <Button text="About" variant="primary" />
        <Button text="Projects" variant="secondary" />
        <Button text="Contact" variant="outline" />
      </div>
    </div>
  );
}
