"use client"
import React, { useState, useEffect } from 'react'
import { IoMdPlay, IoMdInformationCircle, IoMdClose } from 'react-icons/io'
import { FaBook, FaVideo } from 'react-icons/fa'
import Image from 'next/image'

type VideoItem = {
  id: number
  title: string
  titleAr: string
  embedUrl: string
  description: string
  type: 'youtube' | 'local'
}

export default function HelpPage() {
  const [activeSection, setActiveSection] = useState<'videos' | 'guides'>('videos')
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null)

  const videos: VideoItem[] = [
    {
      id: 1,
      title: "La pré-éclampsie",
      titleAr: "تسمم الحمل",
      embedUrl: "https://www.youtube.com/embed/PceJzw-ZxCo",
      description: "Comprendre et prévenir la pré-éclampsie pendant la grossesse",
      type: 'youtube'
    },
    {
      id: 2,
      title: "Mesure de pression artérielle",
      titleAr: "طريقة قياس ضغط الدم",
      embedUrl: "https://www.youtube.com/embed/lIYiANhR9M8",
      description: "Comment mesurer correctement la pression artérielle",
      type: 'youtube'
    },
    {
      id: 3,
      title: "Chimie des urines",
      titleAr: "تحليل البول",
      embedUrl: "/v1.mp4",
      description: "Importance et interprétation de l'analyse d'urine",
      type: 'local'
    },
    {
      id: 4,
      title: "Alimentation de la femme enceinte",
      titleAr: "تغذية المرأة الحامل",
      embedUrl: "https://www.youtube.com/embed/FPwUTzZXjEQ",
      description: "Guide nutritionnel pour une grossesse saine",
      type: 'youtube'
    }
  ]

  const handleVideoClick = (video: VideoItem) => {
    setSelectedVideo(video)
  }

  const closeVideo = () => {
    setSelectedVideo(null)
  }

  // Keyboard ESC support and body scroll lock
  useEffect(() => {
    if (selectedVideo) {
      // Lock body scroll when modal is open
      document.body.style.overflow = 'hidden'
      
      // ESC key to close
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') closeVideo()
      }
      
      window.addEventListener('keydown', handleEsc)
      
      return () => {
        document.body.style.overflow = 'unset'
        window.removeEventListener('keydown', handleEsc)
      }
    }
  }, [selectedVideo])

  return (
    <>
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
      
    <main className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="w-full h-[25vh] fixed top-0 left-0 bg-gradient-to-r from-pink-50 via-pink-200 via-50% to-pink-50 z-10 flex flex-col justify-center items-center shadow-lg">
        <h1 className='text-4xl sm:text-5xl font-bold text-gray-400 w-full text-center px-4'>Eclipsa</h1>
        <br />
        <p className='text-base sm:text-lg text-gray-500 px-4 text-center'>
          Guide d&apos;utilisation et ressources éducatives
        </p>
        <p className='text-sm text-gray-400 mt-1 px-4'>
          دليل الاستخدام والموارد التعليمية
        </p>
      </div>

      {/* Content Section */}
      <div className='min-h-[75vh] w-full mt-[25vh] bg-white rounded-t-[2rem] border-t-4 border-pink-300 flex flex-col items-center p-4 sm:p-6 overflow-y-auto pb-20'>
        
        {/* Section Toggle */}
        <div className='flex gap-2 sm:gap-4 mb-4 sm:mb-6 w-full'>
          <button
            onClick={() => setActiveSection('videos')}
            className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-full font-bold text-sm sm:text-lg transition-all ${
              activeSection === 'videos'
                ? 'bg-pink-400 text-white shadow-lg'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            <FaVideo className="inline mr-1 sm:mr-2 text-base sm:text-lg" />
            <span className="hidden sm:inline">Vidéos / فيديوهات</span>
            <span className="sm:hidden">Vidéos</span>
          </button>
          <button
            onClick={() => setActiveSection('guides')}
            className={`flex-1 py-2 sm:py-3 px-3 sm:px-6 rounded-full font-bold text-sm sm:text-lg transition-all ${
              activeSection === 'guides'
                ? 'bg-pink-400 text-white shadow-lg'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            <FaBook className="inline mr-1 sm:mr-2 text-base sm:text-lg" />
            <span className="hidden sm:inline">Guides / أدلة</span>
            <span className="sm:hidden">Guides</span>
          </button>
        </div>

        {/* Videos Section */}
        {activeSection === 'videos' && (
          <div className='w-full'>
            <div className='bg-pink-50 border-2 border-pink-200 rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6'>
              <div className='flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3'>
                <IoMdInformationCircle className='text-pink-400 text-2xl sm:text-3xl flex-shrink-0' />
                <h2 className='text-lg sm:text-2xl font-bold text-gray-600'>
                  Vidéos éducatives
                </h2>
              </div>
              <p className='text-sm sm:text-base text-gray-500 text-center'>
                الفيديوهات التعليمية
              </p>
            </div>

            <div className='grid grid-cols-1 gap-4 sm:gap-6 pb-6'>
              {videos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => handleVideoClick(video)}
                  className='bg-gradient-to-br from-pink-50 to-white border-2 border-pink-300 rounded-2xl p-4 sm:p-6 shadow-lg active:shadow-xl transition-all cursor-pointer'
                >
                  <div className='flex items-center justify-between mb-3 sm:mb-4'>
                    <div className='bg-pink-400 rounded-full p-3 sm:p-4 shadow-md'>
                      <IoMdPlay className='text-white text-2xl sm:text-3xl' />
                    </div>
                    <span className='bg-pink-200 text-pink-600 px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-bold'>
                      Vidéo {video.id}
                    </span>
                  </div>
                  
                  <h3 className='text-base sm:text-xl font-bold text-gray-700 mb-1 sm:mb-2'>
                    {video.title}
                  </h3>
                  <h4 className='text-sm sm:text-lg font-semibold text-gray-500 mb-2 sm:mb-3 text-right'>
                    {video.titleAr}
                  </h4>
                  
                  <p className='text-xs sm:text-sm text-gray-600 leading-relaxed mb-3'>
                    {video.description}
                  </p>
                  
                  <div className='pt-3 border-t border-pink-200'>
                    <div className='w-full bg-pink-400 text-white font-bold py-2 sm:py-3 rounded-xl flex items-center justify-center gap-2 text-sm sm:text-base'>
                      <IoMdPlay />
                      Regarder la vidéo
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Guides Section */}
        {activeSection === 'guides' && (
          <div className='w-full pb-6'>
            <div className='bg-pink-50 border-2 border-pink-200 rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6'>
              <div className='flex items-center gap-2 sm:gap-3 mb-2'>
                <FaBook className='text-pink-400 text-2xl sm:text-3xl flex-shrink-0' />
                <h2 className='text-lg sm:text-2xl font-bold text-gray-600'>
                  Guides de santé
                </h2>
              </div>
              <p className='text-sm sm:text-base text-gray-500 text-center'>
                أدلة الصحة الأمومية
              </p>
            </div>

            {/* Guide Cards */}
            <div className='space-y-4 sm:space-y-6'>
              {/* Guide 1 - Alimentation */}
              <div className='bg-white border-2 border-pink-300 rounded-2xl overflow-hidden shadow-lg'>
                <div className='bg-gradient-to-r from-pink-400 to-pink-300 p-3 sm:p-4'>
                  <h3 className='text-lg sm:text-2xl font-bold text-white text-center'>
                    L&apos;alimentation de la femme enceinte
                  </h3>
                  <p className='text-white text-center mt-1 text-sm sm:text-base'>
                    تغذية المرأة الحامل
                  </p>
                </div>
                <div className='p-4 sm:p-6'>
                  <div className='w-full rounded-xl shadow-md mb-4 overflow-hidden'>
                    <Image 
                      src="/eclipsa1.jpg" 
                      alt="Alimentation femme enceinte"
                      width={800} 
                      height={1200}
                      className='w-full h-auto'
                      priority
                    />
                  </div>
                  <div className='space-y-2 sm:space-y-3 text-gray-600 text-sm sm:text-base'>
                    <div className='flex items-start gap-2'>
                      <span className='text-pink-400 font-bold text-lg'>•</span>
                      <p>Besoins nutritionnels pendant la grossesse</p>
                    </div>
                    <div className='flex items-start gap-2'>
                      <span className='text-pink-400 font-bold text-lg'>•</span>
                      <p>Micronutriments essentiels (Fer, Acide Folique, Calcium, Iode)</p>
                    </div>
                    <div className='flex items-start gap-2'>
                      <span className='text-pink-400 font-bold text-lg'>•</span>
                      <p>Aliments à limiter ou éviter</p>
                    </div>
                    <div className='flex items-start gap-2'>
                      <span className='text-pink-400 font-bold text-lg'>•</span>
                      <p>Conseils nutritionnels de la sage-femme</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guide 2 - Lien mère-enfant */}
              <div className='bg-white border-2 border-pink-300 rounded-2xl overflow-hidden shadow-lg'>
                <div className='bg-gradient-to-r from-pink-400 to-pink-300 p-3 sm:p-4'>
                  <h3 className='text-lg sm:text-2xl font-bold text-white text-center'>
                    Le lien mère-enfant
                  </h3>
                  <p className='text-white text-center mt-1 text-sm sm:text-base'>
                    العلاقة بين الأم والطفل
                  </p>
                </div>
                <div className='p-4 sm:p-6'>
                  <div className='w-full rounded-xl shadow-md mb-4 overflow-hidden'>
                    <Image
                      src="/eclipsa2.jpg" 
                      alt="Lien mère-enfant"
                      width={800} 
                      height={1200}
                      className='w-full h-auto'
                      priority
                    />
                  </div>
                  <div className='space-y-2 sm:space-y-3 text-gray-600 text-sm sm:text-base'>
                    <div className='flex items-start gap-2'>
                      <span className='text-pink-400 font-bold text-lg'>•</span>
                      <p>Le lien mère-enfant pendant la grossesse</p>
                    </div>
                    <div className='flex items-start gap-2'>
                      <span className='text-pink-400 font-bold text-lg'>•</span>
                      <p>Contact peau à peau et allaitement maternel</p>
                    </div>
                    <div className='flex items-start gap-2'>
                      <span className='text-pink-400 font-bold text-lg'>•</span>
                      <p>Importance pour le développement de l&apos;enfant</p>
                    </div>
                    <div className='flex items-start gap-2'>
                      <span className='text-pink-400 font-bold text-lg'>•</span>
                      <p>Rôle de la sage-femme dans l&apos;accompagnement</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* How to use the app */}
              <div className='bg-white border-2 border-green-300 rounded-2xl overflow-hidden shadow-lg'>
                <div className='bg-gradient-to-r from-green-400 to-green-300 p-3 sm:p-4'>
                  <h3 className='text-lg sm:text-2xl font-bold text-white text-center'>
                    Comment utiliser l&apos;application
                  </h3>
                  <p className='text-white text-center mt-1 text-sm sm:text-base'>
                    كيفية استخدام التطبيق
                  </p>
                </div>
                <div className='p-4 sm:p-6'>
                  <div className='space-y-3 sm:space-y-4'>
                    <div className='bg-green-50 p-3 sm:p-4 rounded-xl border border-green-200'>
                      <h4 className='font-bold text-gray-700 mb-1 sm:mb-2 text-sm sm:text-base'>1. Connexion au compte</h4>
                      <p className='text-gray-600 text-xs sm:text-sm'>
                        Utilisez votre code patient fourni par votre sage-femme pour accéder à votre compte.
                      </p>
                    </div>
                    
                    <div className='bg-green-50 p-3 sm:p-4 rounded-xl border border-green-200'>
                      <h4 className='font-bold text-gray-700 mb-1 sm:mb-2 text-sm sm:text-base'>2. Suivi de grossesse</h4>
                      <p className='text-gray-600 text-xs sm:text-sm'>
                        Enregistrez vos mesures régulièrement (pression artérielle, poids, etc.).
                      </p>
                    </div>
                    
                    <div className='bg-green-50 p-3 sm:p-4 rounded-xl border border-green-200'>
                      <h4 className='font-bold text-gray-700 mb-1 sm:mb-2 text-sm sm:text-base'>3. Consultez les ressources</h4>
                      <p className='text-gray-600 text-xs sm:text-sm'>
                        Regardez les vidéos éducatives et consultez les guides de santé.
                      </p>
                    </div>
                    
                    <div className='bg-green-50 p-3 sm:p-4 rounded-xl border border-green-200'>
                      <h4 className='font-bold text-gray-700 mb-1 sm:mb-2 text-sm sm:text-base'>4. Contact avec votre sage-femme</h4>
                      <p className='text-gray-600 text-xs sm:text-sm'>
                        En cas de questions ou préoccupations, contactez votre sage-femme.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Video Modal - Best UI/UX */}
      {selectedVideo && (
        <>
          {/* Backdrop with blur effect */}
          <div 
            className='fixed inset-0 bg-black/95 backdrop-blur-sm z-50 animate-fadeIn'
            onClick={closeVideo}
          />
          
          {/* Video Container */}
          <div className='fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 pointer-events-none'>
            <div className='w-full max-w-5xl pointer-events-auto animate-slideUp'>
              {/* Header with gradient */}
              <div className='bg-gradient-to-r from-pink-500 via-pink-400 to-pink-500 rounded-t-3xl p-4 sm:p-6 shadow-2xl'>
                <div className='flex items-center justify-between gap-4'>
                  <div className='flex-1 min-w-0'>
                    <div className='flex items-center gap-3 mb-2'>
                      <div className='bg-white/20 backdrop-blur-sm rounded-full p-2'>
                        <IoMdPlay className='text-white text-xl sm:text-2xl' />
                      </div>
                      <span className='bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold'>
                        Vidéo {selectedVideo.id}/4
                      </span>
                    </div>
                    <h3 className='text-white font-bold text-lg sm:text-2xl truncate'>
                      {selectedVideo.title}
                    </h3>
                    <p className='text-white/90 text-sm sm:text-base mt-1 truncate'>
                      {selectedVideo.titleAr}
                    </p>
                  </div>
                  <button
                    onClick={closeVideo}
                    className='bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 sm:p-4 transition-all hover:scale-110 active:scale-95 flex-shrink-0 group'
                    aria-label="Fermer la vidéo"
                  >
                    <IoMdClose className='text-white text-2xl sm:text-3xl group-hover:rotate-90 transition-transform duration-300' />
                  </button>
                </div>
              </div>

              {/* Video Player */}
              <div className='relative w-full bg-black shadow-2xl' style={{ paddingBottom: '56.25%' }}>
                {selectedVideo.type === 'youtube' ? (
                  <iframe
                    className='absolute top-0 left-0 w-full h-full'
                    src={`${selectedVideo.embedUrl}?autoplay=1&rel=0&modestbranding=1`}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    className='absolute top-0 left-0 w-full h-full object-contain'
                    controls
                    autoPlay
                    playsInline
                    controlsList="nodownload"
                  >
                    <source src={selectedVideo.embedUrl} type="video/mp4" />
                    Votre navigateur ne supporte pas la lecture de vidéos.
                  </video>
                )}
              </div>

              {/* Description Card */}
              <div className='bg-white rounded-b-3xl p-4 sm:p-6 shadow-2xl'>
                <div className='flex items-start gap-3'>
                  <div className='bg-pink-100 rounded-full p-2 sm:p-3 flex-shrink-0 mt-1'>
                    <IoMdInformationCircle className='text-pink-500 text-xl sm:text-2xl' />
                  </div>
                  <div className='flex-1 min-w-0'>
                    <h4 className='font-bold text-gray-800 text-sm sm:text-base mb-2'>
                      À propos de cette vidéo
                    </h4>
                    <p className='text-gray-600 text-sm sm:text-base leading-relaxed'>
                      {selectedVideo.description}
                    </p>
                  </div>
                </div>
                
                {/* Navigation Hints */}
                <div className='mt-4 pt-4 border-t border-gray-200 flex items-center justify-center gap-2 text-gray-400 text-xs sm:text-sm'>
                  <span>Appuyez sur</span>
                  <kbd className='bg-gray-100 px-2 py-1 rounded text-gray-600 font-semibold'>ESC</kbd>
                  <span>ou cliquez à l&apos;extérieur pour fermer</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
    </>
  )
}
