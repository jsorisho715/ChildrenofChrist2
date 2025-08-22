import Image from "next/image"

export default function KidTiles() {
  const tiles = [
    {
      src: "/images/kids/Kidspic3.png",
      alt: "Kids reading together",
      caption: "Your gift fuels learning and mentorship."
    },
    {
      src: "/images/kids/Kidspic4.png", 
      alt: "Kids playing soccer in the park",
      caption: "Play, friendship, and safe spaces."
    },
    {
      src: "/images/kids/Kidspic5.png",
      alt: "Kids painting art in class", 
      caption: "Creativity that builds confidence."
    }
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {tiles.map((tile, index) => (
            <div 
              key={index}
              className="bg-card rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg">
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-sm text-muted-foreground text-center leading-relaxed">
                  {tile.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}