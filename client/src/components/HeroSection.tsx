export default function HeroSection() {
  return (
    <section className="border-b border-foreground py-16 md:py-24">
      <div className="container">
        {/* Hero Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-widest text-muted-foreground">
                MINIMALIST COLLECTION
              </p>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                PURE GEOMETRY
              </h1>
            </div>

            <p className="text-sm leading-relaxed text-foreground max-w-sm">
              Architectural precision meets uncompromising quality. Each piece is designed with geometric clarity and crafted for those who understand that true luxury is in simplicity.
            </p>

            <div className="flex gap-4 pt-4">
              <button className="px-6 py-3 border border-foreground font-bold text-sm hover:bg-foreground hover:text-background transition-all duration-150 active:scale-95">
                EXPLORE
              </button>
              <button className="px-6 py-3 bg-foreground text-background font-bold text-sm hover:bg-accent hover:text-foreground transition-all duration-150 active:scale-95">
                NEW ARRIVALS
              </button>
            </div>
          </div>

          {/* Geometric Pattern */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-sm">
              {/* Geometric shapes */}
              <div className="absolute top-0 right-0 w-32 h-32 border-2 border-foreground" />
              <div className="absolute top-16 left-0 w-24 h-24 border-2 border-accent" />
              <div className="absolute bottom-0 right-16 w-40 h-40 border-2 border-foreground opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-xs font-bold tracking-widest mb-2">SINCE</p>
                  <p className="text-5xl font-bold">2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
