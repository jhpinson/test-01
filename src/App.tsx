import { useState, useEffect } from 'react';
import { Search, X, ChevronRight, PlayCircle, ThumbsUp, ThumbsDown, Share2, Flag, Download, Eye, Calendar, User, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VideoCardProps {
  title: string;
  category: string;
  resolution: string;
  duration: string;
  thumbnail?: string;
  views?: string;
  date?: string;
  onSelect?: () => void;
}

const VideoCard = ({ title, category, resolution, duration, thumbnail, onSelect }: VideoCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="group cursor-pointer"
    onClick={onSelect}
  >
    <div className="relative rounded overflow-hidden aspect-video mb-3 bg-zinc-200 dark:bg-zinc-800">
      {thumbnail ? (
        <img 
          src={thumbnail} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <PlayCircle className="text-zinc-400 dark:text-zinc-700 w-12 h-12" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
      <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
        {duration}
      </span>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
        <PlayCircle className="text-white w-16 h-16" />
      </div>
    </div>
    <h3 className="font-bold text-sm leading-snug group-hover:text-primary transition-colors dark:text-zinc-100 line-clamp-2">
      {title}
    </h3>
    <div className="mt-1 flex items-center text-[10px] font-bold uppercase tracking-wider text-zinc-500">
      <span className="text-primary mr-2">{category}</span>
      <span>• {resolution}</span>
    </div>
  </motion.div>
);

const Logo = ({ t1 = "FILM", t2 = "PORNO", color = "text-primary", bg = "bg-primary", size = "normal" }) => (
  <div className={`flex items-center group cursor-pointer select-none ${size === "small" ? "scale-90 origin-left" : ""}`}>
    <div className={`relative flex items-center justify-center ${bg} ${size === "small" ? "w-7 h-7" : "w-8 h-8"} rounded-sm transform -skew-x-12 mr-2 group-hover:scale-110 transition-transform duration-300`}>
      <PlayCircle className={`${size === "small" ? "w-4 h-4" : "w-5 h-5"} text-white fill-current`} />
      <div className={`absolute -inset-1 ${bg}/20 blur-sm rounded-sm opacity-0 group-hover:opacity-100 transition-opacity`}></div>
    </div>
    <div className="flex flex-col leading-none">
      <span className={`${size === "small" ? "text-lg" : "text-2xl"} font-black tracking-tighter uppercase italic dark:text-white`}>
        {t1}<span className={color}>{t2}</span>
      </span>
      <span className={`${size === "small" ? "text-[6px]" : "text-[7px]"} font-bold tracking-[0.2em] uppercase text-zinc-500 -mt-0.5 whitespace-nowrap`}>
        Erovia Network
      </span>
    </div>
  </div>
);

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoCardProps | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedVideo]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const baseVideos: VideoCardProps[] = [
    {
      title: "Adriana Chechik se fait défoncer le cul par son mec",
      category: "Anal",
      resolution: "1920x1080",
      duration: "12:26",
      thumbnail: "https://picsum.photos/seed/v1/400/225",
      views: "1.2M",
      date: "Il y a 2 jours"
    },
    {
      title: "Casting sauvage avec une petite blonde très gourmande",
      category: "Amateur",
      resolution: "1080p",
      duration: "08:45",
      thumbnail: "https://picsum.photos/seed/v2/400/225",
      views: "850K",
      date: "Il y a 1 semaine"
    },
    {
      title: "Double pénétration extrême pour la belle Lana Rhoades",
      category: "Hardcore",
      resolution: "4K ULTRA HD",
      duration: "15:10",
      thumbnail: "https://picsum.photos/seed/v3/400/225",
      views: "2.5M",
      date: "Il y a 3 jours"
    },
    {
      title: "Une branlette espagnole qui finit en gros facial bien crémeux",
      category: "Blowjob",
      resolution: "1080p",
      duration: "22:00",
      thumbnail: "https://picsum.photos/seed/v4/400/225",
      views: "420K",
      date: "Il y a 1 mois"
    },
    {
      title: "Jeune étudiante française surprise par son prof de sport",
      category: "Reality",
      resolution: "1920x1080",
      duration: "19:42",
      thumbnail: "https://picsum.photos/seed/v5/400/225",
      views: "1.8M",
      date: "Il y a 5 jours"
    },
    {
      title: "Grosse sodomie brutale pour cette petite beurette de cité",
      category: "Sodomie",
      resolution: "HD",
      duration: "11:15",
      thumbnail: "https://picsum.photos/seed/v6/400/225",
      views: "930K",
      date: "Il y a 2 semaines"
    },
    {
      title: "Les plus belles MILF françaises s'éclatent en partouze",
      category: "MILF",
      resolution: "Full HD",
      duration: "34:01",
      thumbnail: "https://picsum.photos/seed/v7/400/225",
      views: "3.1M",
      date: "Il y a 1 jour"
    },
    {
      title: "Un facial généreux après une fellation passionnée",
      category: "Fellation",
      resolution: "1080p",
      duration: "06:58",
      thumbnail: "https://picsum.photos/seed/v8/400/225",
      views: "560K",
      date: "Il y a 4 jours"
    }
  ];

  // Generate 40 videos (10 rows of 4)
  const videos = Array.from({ length: 40 }, (_, i) => ({
    ...baseVideos[i % baseVideos.length],
    thumbnail: `https://picsum.photos/seed/v${i + 1}/400/225`
  }));

  const specializedSites = [
    { t1: "AMATEUR", t2: "PORN", color: "text-emerald-500", bg: "bg-emerald-500", domain: "amateurporn-tube.com" },
    { t1: "ANAL", t2: "PORN", color: "text-rose-500", bg: "bg-rose-500", domain: "videos-de-sodomies.com" },
    { t1: "BAISE", t2: "MONCUL", color: "text-amber-500", bg: "bg-amber-500", domain: "baisemoncul.com" },
    { t1: "BLACK", t2: "INPORN", color: "text-indigo-500", bg: "bg-indigo-500", domain: "blackinporn.com" },
    { t1: "FELLATIONS", t2: "HARD", color: "text-sky-500", bg: "bg-sky-500", domain: "fellations-hard.com" },
    { t1: "CREAMPIE", t2: "PORNO", color: "text-pink-500", bg: "bg-pink-500", domain: "creampie-porno.com" },
    { t1: "PORN", t2: "FRANCAIS", color: "text-blue-500", bg: "bg-blue-500", domain: "porn-francais.com" },
    { t1: "LESBIENNE", t2: "PORNO", color: "text-violet-500", bg: "bg-violet-500", domain: "lesbienne-porno.com" },
    { t1: "MILF", t2: "PORNO", color: "text-red-500", bg: "bg-red-500", domain: "milf-porno.net" },
    { t1: "PARTOUZE", t2: "GEANTE", color: "text-slate-500", bg: "bg-slate-500", domain: "partouzegeante.com" },
    { t1: "TRIO", t2: "PORNO", color: "text-teal-500", bg: "bg-teal-500", domain: "trio-porno.com" },
    { t1: "BELLE", t2: "MERE", color: "text-lime-500", bg: "bg-lime-500", domain: "belle-mere-porno.com" },
    { t1: "MASSAGE", t2: "COQUIN", color: "text-fuchsia-500", bg: "bg-fuchsia-500", domain: "massage-coquin.com" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 py-4 px-6 lg:px-12 bg-white dark:bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
          <AnimatePresence mode="wait">
            {!isSearchOpen ? (
              <motion.div 
                key="logo-nav"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center space-x-10"
              >
                <div onClick={() => setSelectedVideo(null)}>
                  <Logo />
                </div>
                <nav className="hidden lg:flex items-center space-x-6 text-xs font-bold uppercase tracking-widest">
                  <button onClick={() => setSelectedVideo(null)} className={!selectedVideo ? "text-primary" : "hover:text-primary transition-colors"}>Accueil</button>
                  <a href="#" className="hover:text-primary transition-colors">Catégories</a>
                  <a href="#" className="hover:text-primary transition-colors">Mots-clés</a>
                  <a href="#" className="hover:text-primary transition-colors">Nos Sites</a>
                </nav>
              </motion.div>
            ) : (
              <div className="lg:hidden flex-1" />
            )}
          </AnimatePresence>
          
          <div className="flex items-center">
            {/* Desktop Search */}
            <div className="hidden lg:flex relative items-center">
              <input 
                type="text" 
                placeholder="Rechercher une vidéo..." 
                className="bg-zinc-100 dark:bg-zinc-800 border-none text-xs px-4 py-2 pr-10 rounded w-64 focus:ring-1 focus:ring-primary dark:text-white placeholder-zinc-500"
              />
              <Search className="absolute right-3 text-zinc-500 w-4 h-4" />
            </div>

            {/* Mobile Search Toggle & Input */}
            <div className="lg:hidden flex items-center">
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div 
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 'auto', opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    className="flex items-center overflow-hidden"
                  >
                    <div className="relative flex items-center mr-2">
                      <input 
                        autoFocus
                        type="text" 
                        placeholder="Rechercher..." 
                        className="bg-zinc-100 dark:bg-zinc-800 border-none text-xs px-4 py-2 pr-10 rounded w-[calc(100vw-120px)] focus:ring-1 focus:ring-primary dark:text-white placeholder-zinc-500"
                      />
                      <Search className="absolute right-3 text-zinc-500 w-4 h-4" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                {isSearchOpen ? (
                  <X className="w-5 h-5 text-zinc-500" />
                ) : (
                  <Search className="w-5 h-5 text-zinc-500" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-6 lg:px-12 py-8">
        <AnimatePresence mode="wait">
          {!selectedVideo ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Video Grid - Starts directly below header */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                {videos.map((video, idx) => (
                  <VideoCard key={idx} {...video} onSelect={() => setSelectedVideo(video)} />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center space-x-2 mb-20">
                <button className="w-10 h-10 flex items-center justify-center bg-primary text-white font-bold rounded shadow-lg shadow-primary/20">1</button>
                <button className="w-10 h-10 flex items-center justify-center bg-white dark:bg-zinc-900 text-zinc-400 hover:text-primary font-bold rounded border border-zinc-200 dark:border-zinc-800 transition-colors">2</button>
                <button className="w-10 h-10 flex items-center justify-center bg-white dark:bg-zinc-900 text-zinc-400 hover:text-primary font-bold rounded border border-zinc-200 dark:border-zinc-800 transition-colors">3</button>
                <span className="text-zinc-400 px-2 italic">...</span>
                <button className="w-10 h-10 flex items-center justify-center bg-white dark:bg-zinc-900 text-zinc-400 hover:text-primary font-bold rounded border border-zinc-200 dark:border-zinc-800 transition-colors">168</button>
                <button className="px-6 h-10 flex items-center justify-center bg-primary text-white font-bold rounded shadow-lg shadow-primary/20 uppercase tracking-widest text-[10px] hover:bg-opacity-90 transition-all ml-4 flex items-center">
                  Suivant <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="video-page"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex flex-col lg:flex-row gap-12"
            >
              {/* Main Content */}
              <div className="flex-1">
                {/* Video Player Placeholder */}
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden shadow-2xl mb-8 group">
                  <img 
                    src={selectedVideo.thumbnail?.replace('400/225', '1280/720')} 
                    alt={selectedVideo.title}
                    className="w-full h-full object-cover opacity-40"
                    referrerPolicy="no-referrer"
                  />
                  {/* Logo Overlay on Player */}
                  <div className="absolute top-4 left-4 opacity-40 group-hover:opacity-100 transition-opacity">
                    <Logo size="small" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-xl shadow-primary/40">
                      <PlayCircle className="w-12 h-12 text-white fill-current" />
                    </div>
                  </div>
                  {/* Player Controls Placeholder */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="h-1 bg-zinc-600 rounded-full mb-4">
                      <div className="h-full bg-primary w-1/3 rounded-full"></div>
                    </div>
                    <div className="flex items-center justify-between text-white text-xs">
                      <div className="flex items-center space-x-4">
                        <PlayCircle className="w-5 h-5" />
                        <span>04:12 / {selectedVideo.duration}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="font-bold uppercase tracking-widest text-[10px] bg-white/20 px-2 py-0.5 rounded">1080p</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video Info */}
                <div className="mb-10">
                  <h1 className="text-2xl lg:text-3xl font-black italic uppercase tracking-tighter mb-4 dark:text-white leading-tight">
                    {selectedVideo.title}
                  </h1>
                  
                  <div className="flex flex-wrap items-center justify-between gap-6 border-b border-zinc-200 dark:border-zinc-800 pb-6">
                    <div className="flex items-center space-x-6 text-xs font-bold uppercase tracking-widest text-zinc-500">
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-2 text-primary" />
                        {selectedVideo.views} vues
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        {selectedVideo.date}
                      </div>
                      <div className="flex items-center text-primary">
                        {selectedVideo.category}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-900 px-4 py-2.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors text-[10px] font-black uppercase tracking-widest">
                        <ThumbsUp className="w-4 h-4 text-emerald-500" />
                        <span>12K</span>
                      </button>
                      <button className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-900 px-4 py-2.5 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors text-[10px] font-black uppercase tracking-widest">
                        <Share2 className="w-4 h-4 text-sky-500" />
                        <span>Partager</span>
                      </button>
                      <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2.5 rounded hover:bg-opacity-90 transition-colors text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                        <Download className="w-4 h-4" />
                        <span>Télécharger</span>
                      </button>
                      <button className="p-2.5 text-zinc-400 hover:text-rose-500 transition-colors">
                        <Flag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Description & Tags */}
                <div className="flex flex-col gap-12">
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      Découvrez cette scène exclusive mettant en scène la talentueuse Adriana Chechik dans une performance inoubliable. 
                      Qualité 4K disponible pour les membres premium. N'oubliez pas de liker et de vous abonner pour plus de contenu exclusif Erovia.
                    </p>
                  </div>

                  {/* Tags Section */}
                  <div>
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="h-4 w-1 bg-primary"></div>
                      <h3 className="text-xs font-black uppercase tracking-widest dark:text-white">
                        Mots-clés & Catégories
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Threesome", "MILF", "Pornstar", "Hardcore", "partage-bite", 
                        "double-fellation", "baise-intense", "cul-rebondi", "pov", 
                        "amateur-maison", "fellation", "gorge-profonde", "levrette", 
                        "missionnaire", "ejaculation-faciale", "avalement-sperme", 
                        "gros-seins", "blonde", "brunette", "corps-voluptueux", 
                        "gros-cul", "seins-naturels"
                      ].map(tag => (
                        <span 
                          key={tag} 
                          className="bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 rounded text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest hover:bg-primary hover:text-white transition-all cursor-pointer border border-zinc-200 dark:border-zinc-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar - Related Videos */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="h-6 w-1.5 bg-primary"></div>
                  <h2 className="text-xl font-black italic uppercase tracking-tighter dark:text-white">
                    VIDÉOS SIMILAIRES
                  </h2>
                </div>
                <div className="space-y-6">
                  {videos.slice(0, 6).map((video, idx) => (
                    <div 
                      key={idx} 
                      className="flex gap-3 group cursor-pointer"
                      onClick={() => setSelectedVideo(video)}
                    >
                      <div className="w-32 aspect-video rounded overflow-hidden flex-shrink-0 bg-zinc-200 dark:bg-zinc-800 relative">
                        <img 
                          src={video.thumbnail} 
                          alt={video.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[8px] font-bold px-1 py-0.5 rounded">
                          {video.duration}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors dark:text-zinc-200 mb-1">
                          {video.title}
                        </h4>
                        <div className="flex flex-col text-[9px] font-bold uppercase tracking-widest text-zinc-500">
                          <span className="text-primary">{video.category}</span>
                          <span>{video.views} vues</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-8 py-3 bg-zinc-100 dark:bg-zinc-900 text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:bg-primary hover:text-white transition-all rounded">
                  Voir plus de vidéos
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Specialized Sites */}
        <div className="mt-24 mb-24">
          <div className="flex items-center space-x-3 mb-10">
            <div className="h-8 w-2 bg-primary"></div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter dark:text-white">
              NOS SITES SPÉCIALISÉS
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {specializedSites.map((site, idx) => (
              <a 
                key={idx} 
                href={`https://${site.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded hover:border-zinc-400 dark:hover:border-zinc-600 transition-all group hover:shadow-lg"
              >
                <Logo t1={site.t1} t2={site.t2} color={site.color} bg={site.bg} size="small" />
                <div className="mt-1 text-[8px] font-bold text-zinc-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  {site.domain}
                </div>
              </a>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-950 py-20 px-6 lg:px-12 border-t border-zinc-200 dark:border-zinc-900">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start space-y-12 lg:space-y-0">
            <div className="max-w-xl">
              <Logo />
              <p className="text-sm text-zinc-500 leading-relaxed mb-8 mt-6">
                Bienvenue sur notre plateforme de streaming pour adultes, votre destination ultime pour du contenu exclusif et varié. Découvrez une vaste collection de vidéos mettant en scène des performances intimes, des scénarios captivants et une diversité de genres pour tous les goûts. Notre catalogue offre une qualité vidéo premium avec du contenu régulièrement mis à jour. Rejoignez notre communauté pour accéder à une expérience divertissante sans limites.
              </p>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">
                © 2026 FILM PORNO . TOUS DROITS RÉSERVÉS.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-x-20 gap-y-6">
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-300 mb-6">Plateforme</h4>
                <ul className="space-y-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  <li><a href="#" className="hover:text-primary transition-colors">Programme partenaire</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Confidentialité</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Conditions</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-300 mb-6">Support</h4>
                <ul className="space-y-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  <li><a href="#" className="hover:text-primary transition-colors">DMCA</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Aide</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
