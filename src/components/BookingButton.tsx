import { Calendar } from "lucide-react";
import type { ComponentProps } from "react";
import { DOCTOLIB_URL } from "../contact";
import { Button } from "./ui/button";

export function BookingButton({
  children = "Prendre rendez-vous",
  ...props
}: Omit<ComponentProps<typeof Button>, "asChild">) {
  return (
    <Button {...props} asChild>
      <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer">
        <Calendar aria-hidden="true" />
        {children}
        <span className="sr-only"> sur Doctolib (nouvel onglet)</span>
      </a>
    </Button>
  );
}
