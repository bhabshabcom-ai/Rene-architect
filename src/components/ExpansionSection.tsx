import ScrollExpandMedia from './ui/scroll-expansion-hero';

const sampleMediaContent = {
  video: {
    // Architectural animation for the residence in New Zealand
    src: 'https://res.cloudinary.com/dshsndiup/video/upload/v1773764946/Architectural_animation_for_the_residence_in_New_Zealand___3D_Visualization_for_Lamont_Co_and_JASMAX_yhbayr.mp4',
    poster: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop',
    // Modern residential background
    background: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1920&auto=format&fit=crop',
    title: 'Residential Masterpiece',
    date: 'New Zealand Residence',
    scrollToExpand: 'Scroll to Explore',
    about: {
      overview: 'A cinematic exploration of a luxury residence in New Zealand, blending modern architecture with breathtaking landscapes.',
      conclusion: 'Redefining the art of living through visionary design and meticulous craftsmanship.'
    }
  }
};

export default function ExpansionSection() {
  const currentMedia = sampleMediaContent.video;

  return (
    <div className='bg-black'>
      <ScrollExpandMedia
        mediaType="video"
        mediaSrc={currentMedia.src}
        posterSrc={currentMedia.poster}
        bgImageSrc={currentMedia.background}
      />
    </div>
  );
}
