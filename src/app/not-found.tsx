import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-linear-to-br from-navy via-navy-light to-navy relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-green rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <Container className="text-center py-20 relative z-10">
        {/* 404 Number */}
        <div className="relative inline-block mb-6">
          <div className="text-[10rem] sm:text-[12rem] font-bold leading-none gradient-text select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Search className="h-16 w-16 text-white/10" />
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h1>

        <p className="text-lg text-gray-300 mb-10 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button as="a" href="/" variant="accent" icon={<Home className="h-4 w-4" />}>
            Go Home
          </Button>
          <Button
            as="a"
            href="/services"
            variant="outline"
            icon={<ArrowLeft className="h-4 w-4" />}
            className="border-white/30 text-white hover:bg-white/10 hover:text-white"
          >
            View Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
