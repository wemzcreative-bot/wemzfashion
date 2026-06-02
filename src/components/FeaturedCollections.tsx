interface FeaturedProps {
  onCategorySelected: (category: string) => void;
}

export default function FeaturedCollections({ onCategorySelected }: FeaturedProps) {
  return (
    <section className="py-20 md:py-32 px-6 md:px-20 transition-colors duration-300">
      
      {/* Bento Grid Wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full md:h-[800px] overflow-hidden">
        
        {/* Footwear Elite Section (Large Column) */}
        <div 
          onClick={() => onCategorySelected('Footwear')}
          className="md:col-span-8 md:row-span-2 relative group overflow-hidden bg-[#1c1b1b] rounded-[2px] cursor-pointer"
        >
          <img 
            alt="Sneakers" 
            className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 h-[350px] md:h-full" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-kFR5ssiwojQ2LtMct1Sy2jRVy4rGN9vdmZ1QRwuJyxbXWxhV8frWVIJ6od5SqNyNzDbUzdDFydbFG5mZFLyqJQA3HLYg6j0dqYZ5SytQtfNxaWP3IEByP4fdT4mNuxHPP4UcabOsw-2X6hLDAjCGlW4P7J19I9QazrkkAdOlGl3Kt2XRoXC5fwg8el0_qVodRg-nPON5mgOJHahPh8oCPIKV26pTa__JrIvHw2mbWItJXsLF7uZeImW61DyG_RXaq6nFegQKaOQ" 
          />
          {/* Subtle gradient shield overlay */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex flex-col justify-end p-8" />
          
          <div className="absolute bottom-8 left-8 z-10 space-y-1">
            <h3 className="font-headline text-3xl md:text-4xl font-extrabold text-[#e5e2e1] uppercase tracking-wider group-hover:text-[#e9c176] transition-colors">
              ELITE FOOTWEAR
            </h3>
            <p className="font-sans text-[11px] font-bold text-[#e9c176] uppercase tracking-[0.3em]">
              SNEAKERS COLLECTION — explore
            </p>
          </div>
        </div>

        {/* Graphic Tees Section */}
        <div 
          onClick={() => onCategorySelected('Apparel')}
          className="md:col-span-4 relative group overflow-hidden bg-[#1c1b1b] rounded-[2px] cursor-pointer"
        >
          <img 
            alt="T-Shirts" 
            className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 min-h-[250px] md:min-h-0" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFIt2GlCMw0W0fGP7rsr5XclHD3VEYyC4QA-Fm6yKi7xIP0tLOi9jEMRiS48_cKFoNdNsituTIv02w3LFXEcJ2fMuPJeFQJbbWK3XcYDFUyeLj8V3eB7y0pKCZK9Ppr_rUqi-s7n5kCPiq7jWS74qMNlNizhcLqEhvA22Uenz6nvVB-6ouG8r_ODw1CN147ngX-NelVTQPFtTIQQsLVGwpi9ZMZWCo0IUnCe4rjaymvnFf9yE0Th-nDVTsu4WV5TW5oUYSE1fgduU" 
          />
          {/* Subtle gradient shield overlay */}
          <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-all duration-500" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6" />

          <div className="absolute bottom-6 left-6 z-10 space-y-0.5">
            <h3 className="font-headline text-2xl font-bold text-[#e5e2e1] uppercase tracking-wider group-hover:text-[#e9c176] transition-colors">
              GRAPHIC TEES
            </h3>
            <p className="font-sans text-[10px] font-semibold text-[#cfc4c5] uppercase tracking-widest">
              explore collection // apparel
            </p>
          </div>
        </div>

        {/* Accessories/Beanie Section */}
        <div 
          onClick={() => onCategorySelected('Accessories')}
          className="md:col-span-4 relative group overflow-hidden bg-[#1c1b1b] rounded-[2px] cursor-pointer"
        >
          <img 
            alt="Accessories" 
            className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 min-h-[250px] md:min-h-0" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7K8QmIMi_3cdrmtLwZ0qwQbFhMk0A9RDOQN62pjzw7mm1yRvHmDHFV0Qqme8oHLV4vEwzn6V3ih3yEdaTJmrUO9uMsDJ-ZMowx7W06QQAoFySuqC8V7PQaUR9oz8RcdNmmzbidCZxqjq4wyQx7WkqtHy4UGwLdZ40A0fT4_ClZWEsswL-4kHdqn3F7uIHMBQsVXckVyppZu3-B34nYWZBQJQLr8F1O-w-ARxIMvOpl6GsVwTvwpqfdUzXpMtPIhagwvKbS2j5DPw" 
          />
          {/* Subtle gradient shield overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6" />

          <div className="absolute bottom-6 left-6 z-10 space-y-0.5">
            <h3 className="font-headline text-2xl font-bold text-[#e5e2e1] uppercase tracking-wider group-hover:text-[#e9c176] transition-colors">
              ACCESSORIES
            </h3>
            <p className="font-sans text-[10px] font-semibold text-[#cfc4c5] uppercase tracking-widest">
              explore luxury beanies & belts
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}
