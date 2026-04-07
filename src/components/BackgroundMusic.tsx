import { useEffect, useRef } from 'react';

const AUDIO_URL_1 = 'https://res.cloudinary.com/dshsndiup/video/upload/v1773834703/Quiet_Paths_of_Light_aqnwns.mp3';
const AUDIO_URL_2 = 'https://res.cloudinary.com/dshsndiup/video/upload/v1773914571/Quiet_Paths_of_Light_1_mjgkvn.mp3';

export default function BackgroundMusic() {
  const audio1Ref = useRef<HTMLAudioElement | null>(null);
  const audio2Ref = useRef<HTMLAudioElement | null>(null);
  const currentTrackRef = useRef<1 | 2>(1);
  const hasAttempted = useRef(false);
  const fadeRequestRef = useRef<number | null>(null);

  useEffect(() => {
    const audio1 = new Audio(AUDIO_URL_1);
    audio1.loop = false;
    audio1.volume = 0.5;
    audio1Ref.current = audio1;

    const audio2 = new Audio(AUDIO_URL_2);
    audio2.loop = false;
    audio2.volume = 0.5;
    audio2Ref.current = audio2;

    const fadeOut = (audio: HTMLAudioElement, duration = 2500, onComplete?: () => void) => {
      if (fadeRequestRef.current) return;
      
      const startVolume = audio.volume;
      const startTime = performance.now();

      const animateFade = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out quad for a smoother feel
        const easeProgress = 1 - Math.pow(1 - progress, 2);
        audio.volume = startVolume * (1 - easeProgress);

        if (progress < 1) {
          fadeRequestRef.current = requestAnimationFrame(animateFade);
        } else {
          audio.pause();
          fadeRequestRef.current = null;
          if (onComplete) onComplete();
        }
      };

      fadeRequestRef.current = requestAnimationFrame(animateFade);
    };

    const startAudio = () => {
      const audio = currentTrackRef.current === 1 ? audio1 : audio2;
      if (hasAttempted.current && !audio.paused) return;
      
      // Reset state for new playback
      if (fadeRequestRef.current) {
        cancelAnimationFrame(fadeRequestRef.current);
        fadeRequestRef.current = null;
      }
      
      // Keep the 3-second skip for the first track as requested
      if (currentTrackRef.current === 1) {
        audio.currentTime = 3;
      } else {
        audio.currentTime = 0;
      }
      
      audio.volume = 0.5;
      
      audio.play()
        .then(() => {
          hasAttempted.current = true;
        })
        .catch((err) => {
          console.log('Playback blocked:', err);
        });
    };

    const handleTimeUpdate1 = () => {
      // Auto transition to track 2 when track 1 is near end
      if (audio1.duration && audio1.duration - audio1.currentTime < 3 && !fadeRequestRef.current && audio1.volume > 0) {
        fadeOut(audio1, 3000, () => {
          currentTrackRef.current = 2;
          startAudio();
        });
      }
    };

    const handleTimeUpdate2 = () => {
      // Loop back to track 1 when track 2 is near end
      if (audio2.duration && audio2.duration - audio2.currentTime < 3 && !fadeRequestRef.current && audio2.volume > 0) {
        fadeOut(audio2, 3000, () => {
          currentTrackRef.current = 1;
          startAudio();
        });
      }
    };

    const handleMuteToggle = (e: any) => {
      if (audio1Ref.current) audio1Ref.current.muted = e.detail.isMuted;
      if (audio2Ref.current) audio2Ref.current.muted = e.detail.isMuted;
    };

    const handleFadeOutEvent = () => {
      const activeAudio = currentTrackRef.current === 1 ? audio1 : audio2;
      fadeOut(activeAudio, 2000);
    };

    window.addEventListener('toggle-music-mute', handleMuteToggle);
    window.addEventListener('start-music', startAudio);
    window.addEventListener('fade-out-music', handleFadeOutEvent);
    
    audio1.addEventListener('timeupdate', handleTimeUpdate1);
    audio2.addEventListener('timeupdate', handleTimeUpdate2);

    return () => {
      window.removeEventListener('toggle-music-mute', handleMuteToggle);
      window.removeEventListener('start-music', startAudio);
      window.removeEventListener('fade-out-music', handleFadeOutEvent);
      audio1.removeEventListener('timeupdate', handleTimeUpdate1);
      audio2.removeEventListener('timeupdate', handleTimeUpdate2);
      
      if (fadeRequestRef.current) cancelAnimationFrame(fadeRequestRef.current);
      
      if (audio1Ref.current) {
        audio1Ref.current.pause();
        audio1Ref.current.src = "";
      }
      if (audio2Ref.current) {
        audio2Ref.current.pause();
        audio2Ref.current.src = "";
      }
    };
  }, []);

  return null;
}
