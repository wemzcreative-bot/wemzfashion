import { useState, FormEvent } from 'react';
import { Heart, Upload, X, MapPin, Check, Camera } from 'lucide-react';
import { UGCPost } from '../types';

interface CommunitySectionProps {
  posts: UGCPost[];
  onAddPost: (post: UGCPost) => void;
  onLikePost: (id: string) => void;
}

// Preset aesthetic hotlinks so users can upload instantly with extreme high fidelity
const PRESET_AESTHETICS = [
  {
    name: 'Muted Tech Obsidian',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiGzS6br0pI7VHd2ZZarXUNEl0297w6GU3_v5YyWefbtwJhTrdg4YQqglD28-ycwc8Y42eLfLbA6-BN_XLbHF2BdaSG-ocPb9Vu3DD1MbtVYzGUw8n0K0qzp3uGFIM30NpJelAgODHsUv_PUBoReEHydgr1rahsRC3v7PzylZwW5rkCs7GuNMeMjiffGpDADjjK9BeJag-6_gXReraN4iwp-rvIH_-ZWNiOWYQsXk7wNJeIN9qN57HU2Dkz6jcaWUERkzz0WI3Ebc'
  },
  {
    name: 'Brutalist Concrete',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFIt2GlCMw0W0fGP7rsr5XclHD3VEYyC4QA-Fm6yKi7xIP0tLOi9jEMRiS48_cKFoNdNsituTIv02w3LFXEcJ2fMuPJeFQJbbWK3XcYDFUyeLj8V3eB7y0pKCZK9Ppr_rUqi-s7n5kCPiq7jWS74qMNlNizhcLqEhvA22Uenz6nvVB-6ouG8r_ODw1CN147ngX-NelVTQPFtTIQQsLVGwpi9ZMZWCo0IUnCe4rjaymvnFf9yE0Th-nDVTsu4WV5TW5oUYSE1fgduU'
  },
  {
    name: 'Oversized Winter Droop',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6HJBkvMgOd8b3tAzquKLuf7LocLIWn5mKjs_4R6f7AmqQu0XgVvviIKV1lU-SKm8U-lHpRWfEoenJkDLZGrss1WSOsXsoqK5YQ6uRjxKbYxTZyOpsJTNYx8uxCMavtJkqJsgZ3ewOSlTQMUrwOov297r-6ueYOtTLmip1yqsjk7fLXyS8GSBJnsDVa_rHpggSMwlXC0-030mHbf9AVXPuqt6CWi4Fc__9EoaQ9XmnxlEt97wlIpKl1HtkNiuUhxmuAG-UwUs3dQM'
  },
  {
    name: 'Hi-Top Street Nav',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3NxRF0t3Q0QxjzUP8M-jcHcbuyefRrEhCcMnWglD5HsDQVnBcETppXz0Ig3Ki3IOwOKIU9JHo4KfmRFKYY73MLBWkANKsYd54shqn2mvoswqzlj2fkPEAlMWLFN8_2LXDvNXQMoIlOe_2aSdw6wkOVJ-NpkJdUHpwGLaWXwbVJqis0y1VWntwGKP88hYslBquN3xyeB5hMcjx_0bLy1Qrhx9REDAAtBRqEezYuJMLlLF8YK-HgvUkzPzJnnFlozYvhVRhF391LzU'
  }
];

export default function CommunitySection({ posts, onAddPost, onLikePost }: CommunitySectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [location, setLocation] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number | null>(0);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const handleFitUpload = (e: FormEvent) => {
    e.preventDefault();
    
    const imageToUse = selectedPresetIndex !== null 
      ? PRESET_AESTHETICS[selectedPresetIndex].image 
      : customUrl.trim() || PRESET_AESTHETICS[0].image;

    const formattedUsername = username.trim() 
      ? (username.startsWith('@') ? username.trim() : `@${username.trim()}`)
      : '@anonymous_bold';

    const cleanLocation = location.trim() || 'Global Urban';

    const newPost: UGCPost = {
      id: `ugc-${Date.now()}`,
      username: formattedUsername,
      location: cleanLocation,
      image: imageToUse,
      likes: Math.floor(10 + Math.random() * 50)
    };

    onAddPost(newPost);
    setSubmissionSuccess(true);
    
    setTimeout(() => {
      setSubmissionSuccess(false);
      setModalOpen(false);
      // Reset forms
      setUsername('');
      setLocation('');
      setCustomUrl('');
      setSelectedPresetIndex(0);
    }, 1200);
  };

  return (
    <section id="community-section" className="py-24 md:py-32 bg-surface-container-lowest transition-all duration-300">
      
      {/* Narrative Section Header */}
      <div className="px-6 md:px-20 mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-3">
          <span className="text-[#e9c176] text-xs font-bold uppercase tracking-[0.25em]">DEYPLOYMENTS IN WILD</span>
          <h2 className="font-headline text-4xl md:text-7xl font-heavy uppercase leading-none">WORN BY THE BOLD</h2>
          <p className="text-[#cfc4c5] text-sm font-light max-w-lg uppercase tracking-wider">Our community curated in the streets. Upload your look and tag us to occupy space in Series One.</p>
        </div>

        <button 
          onClick={() => setModalOpen(true)}
          className="bg-current text-[#131313] dark:text-black hover:bg-[#e9c176] px-8 py-3.5 text-xs font-bold uppercase tracking-widest flex items-center space-x-2 transition-all rounded-[2px]"
        >
          <Upload className="w-4 h-4" />
          <span>UPLOAD YOUR LOOK</span>
        </button>
      </div>

      {/* UGC Gallery Grid */}
      <div className="px-6 md:px-20 grid grid-cols-2 md:grid-cols-5 gap-6">
        {posts.map((post) => (
          <div 
            key={post.id}
            className="group relative aspect-[3/4] bg-[#1c1b1b] rounded-[2px] overflow-hidden shadow-lg"
          >
            <img 
              src={post.image} 
              alt={post.username} 
              className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
            />
            {/* Subtle bottom shading gradient */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black via-black/35 to-transparent p-4 flex flex-col justify-end" />

            <div className="absolute bottom-4 left-4 right-4 z-10 flex justify-between items-end">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">{post.username}</p>
                <p className="text-[9px] text-[#cfc4c5] uppercase tracking-widest flex items-center gap-1 mt-0.5">
                  <MapPin className="w-2.5 h-2.5 text-[#e9c176]" />
                  <span>{post.location}</span>
                </p>
              </div>

              {/* Heart increment trigger */}
              <button 
                onClick={() => onLikePost(post.id)}
                className="bg-white/10 hover:bg-[#e9c176] hover:text-black text-white p-2 rounded-full transition-all flex items-center space-x-1 backdrop-blur-sm group/btn active:scale-90"
              >
                <Heart className="w-3.5 h-3.5 group-hover/btn:scale-110" />
                <span className="text-[10px] font-bold font-mono">{post.likes}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Custom Look Form Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setModalOpen(false)} />
          
          <div className="relative max-w-xl w-full bg-[#131313] dark:bg-[#131313] light:bg-[#f5f5f5] text-current border border-outline-variant/30 p-8 rounded-[2px] shadow-2xl animate-scaleUp max-h-[90vh] overflow-y-auto font-sans">
            
            {/* Header */}
            <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <Camera className="w-5 h-5 text-[#e9c176]" />
                <h3 className="font-headline text-2xl uppercase tracking-wider font-extrabold">
                  SHARE YOUR DEMEANOR
                </h3>
              </div>
              <button 
                onClick={() => setModalOpen(false)}
                className="p-1.5 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-black/5 rounded text-current transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submissionSuccess ? (
              <div className="h-64 flex flex-col items-center justify-center text-center space-y-3 animate-fadeIn">
                <div className="h-14 w-14 bg-green-500/15 text-green-400 rounded-full flex items-center justify-center border border-green-500/30">
                  <Check className="w-7 h-7" />
                </div>
                <p className="font-headline text-xl tracking-widest text-[#cfc4c5]">STATEMENT REGISTERED</p>
                <p className="text-xs text-[#988e90] uppercase tracking-wider">Your street aesthetic has been successfully integrated onto the grid.</p>
              </div>
            ) : (
              <form onSubmit={handleFitUpload} className="space-y-5">
                
                {/* Username */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1.5">Your Instagram / Twitter Handle</label>
                  <input 
                    type="text" 
                    placeholder="e.g. @marcus_bold"
                    value={username}
                    required
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#cfcfcf] border border-outline-variant/40 rounded-[2px] px-3.5 py-2.5 text-xs text-current tracking-widest focus:ring-1 focus:ring-[#e9c176] focus:outline-none uppercase"
                  />
                </div>

                {/* City Coordinates */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1.5">LOCATION COORDINATES</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Brooklyn, NY"
                    value={location}
                    required
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#cfcfcf] border border-outline-variant/40 rounded-[2px] px-3.5 py-2.5 text-xs text-current tracking-widest focus:ring-1 focus:ring-[#e9c176] focus:outline-none uppercase"
                  />
                </div>

                {/* Preset aesthetics chooser */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5] mb-1.5">CHOOSE YOUR STYLING PRESET</label>
                  <div className="grid grid-cols-4 gap-2">
                    {PRESET_AESTHETICS.map((preset, index) => (
                      <div 
                        key={index}
                        onClick={() => {
                          setSelectedPresetIndex(index);
                          setCustomUrl('');
                        }}
                        className={`cursor-pointer group relative aspect-square border-2 rounded-[2px] overflow-hidden transition-all ${
                          selectedPresetIndex === index ? 'border-[#e9c176] scale-102 shadow-lg shadow-[#e9c176]/10' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img 
                          src={preset.image} 
                          alt={preset.name} 
                          className="w-full h-full object-cover grayscale" 
                        />
                        <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Check className="w-5 h-5 text-[#e9c176] font-bold" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Custom URL Option */}
                <div className="border-t border-outline-variant/10 pt-4">
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-[#cfc4c5]">OR PASTE CUSTOM IMAGE URL</label>
                    <span className="text-[9px] text-[#988e90]">Optional overrides preset chooser</span>
                  </div>
                  <input 
                    type="url" 
                    placeholder="https://images.unsplash.com/photo-..."
                    value={customUrl}
                    onChange={(e) => {
                      setCustomUrl(e.target.value);
                      setSelectedPresetIndex(null);
                    }}
                    className="w-full bg-[#1c1b1b] dark:bg-[#1c1b1b] light:bg-[#cfcfcf] border border-outline-variant/40 rounded-[2px] px-3.5 py-2.5 text-xs text-current tracking-widest focus:ring-1 focus:ring-[#e9c176] focus:outline-none"
                  />
                </div>

                {/* Instructions */}
                <p className="text-[10px] text-[#988e90] uppercase tracking-wider leading-relaxed bg-[#1c1b1b]/60 p-3 rounded-[2px]">
                   By submitting, your deployment statement enters our visual registry system. We support architectural proportions. Mass-hype rules apply.
                </p>

                {/* Submit trigger button */}
                <button 
                  type="submit"
                  className="w-full bg-[#e9c176] text-black hover:bg-white text-xs font-headline font-bold uppercase tracking-[0.2em] py-4 transition-all rounded-[2px]"
                >
                  INTEGRATE DEMEANOR LOOK
                </button>

              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
