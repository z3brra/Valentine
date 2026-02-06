import { Card, CardContent } from "@/components/ui/card";
import EnvelopeScene from "@/components/valentine/EnvelopeScene";

export default function ValentinePage() {
  return (
    <div className="min-h-[100svh] w-full bg-gradient-to-b from-[#0b0b11] via-[#0b0b11] to-[#13071a] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-[900px]">
        <Card className="bg-black/30 border-white/10 shadow-2xl overflow-hidden">
          <CardContent className="p-0">
            <div className="relative px-6 py-10 sm:px-10 sm:py-14">
              {/* glow */}
              <div className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-28 left-1/3 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-rose-500/20 blur-3xl" />

              <EnvelopeScene />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}