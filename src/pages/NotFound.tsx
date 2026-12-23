import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="dark relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 text-foreground">
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" aria-hidden />
      <div className="bg-grid bg-fade-mask pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <div className="relative text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Error 404</p>
        <h1 className="mt-4 font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] sm:text-[11rem]">
          4<span className="font-serif font-normal italic text-accent">0</span>4
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-lg text-muted-foreground">
          Ye page exist nahi karta. Shayad link purana hai ya address galat hai.
        </p>
        <Button size="xl" variant="lime" className="mt-8" asChild>
          <Link to="/">
            Back to home
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
