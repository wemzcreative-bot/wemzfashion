import { Diamond, Crown, Zap, Fingerprint } from 'lucide-react';

export default function FeatureBlocks() {
  const features = [
    {
      icon: <Diamond className="w-9 h-9 text-[#e9c176] mb-5" />,
      title: 'PREMIUM QUALITY',
      desc: 'Sourced from the finest mills. Italian leather, Japanese denim, and high-density cotton. Built to endure.'
    },
    {
      icon: <Crown className="w-9 h-9 text-[#e9c176] mb-5" />,
      title: 'STREET CULTURE',
      desc: 'Deeply rooted in the underground art and music scene. We are the uniform of the visionaries.'
    },
    {
      icon: <Zap className="w-9 h-9 text-[#e9c176] mb-5" />,
      title: 'PERFORMANCE READY',
      desc: 'Athletic silhouettes meeting technical innovation. Apparel that moves with the speed of city life.'
    },
    {
      icon: <Fingerprint className="w-9 h-9 text-[#e9c176] mb-5" />,
      title: 'DISTINCTIVE IDENTITY',
      desc: "Limited runs. Unique IDs. We don't mass produce; we curate collections for the bold statement."
    }
  ];

  return (
    <section className="py-20 md:py-28 px-6 md:px-20 transition-colors duration-300">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 border-t border-outline-variant/30 pt-16">
        {features.map((feat, index) => (
          <div 
            key={index}
            className="group hover:translate-y-[-4px] transition-transform duration-300 space-y-2"
          >
            {feat.icon}
            <h4 className="font-headline text-lg md:text-xl font-extrabold uppercase tracking-wider text-current group-hover:text-[#e9c176] transition-colors">
              {feat.title}
            </h4>
            <p className="text-xs text-[#cfc4c5] leading-relaxed uppercase tracking-wide">
              {feat.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
