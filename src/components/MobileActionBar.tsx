import { Phone } from "lucide-react";
import { PHONE_HREF } from "../contact";
import { BookingButton } from "./BookingButton";
import { Button } from "./ui/button";

export function MobileActionBar() {
  return (
    <div className="min-[900px]:hidden fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-border bg-white/95 backdrop-blur-sm px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <Button variant="outline" size="lg" className="flex-1 px-3" asChild>
        <a href={PHONE_HREF}>
          <Phone aria-hidden="true" />
          Appeler
        </a>
      </Button>
      <BookingButton size="lg" className="flex-1 px-3">
        Rendez-vous
      </BookingButton>
    </div>
  );
}
