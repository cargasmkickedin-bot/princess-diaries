import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Flower2,
  Headphones,
  Heart,
  MapPin,
  Menu,
  Music2,
  Pause,
  Play,
  Sparkles,
  Utensils,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { aestheticArtDirection, birthdayLetter, chapters, coverPortrait, photographs, personalRecording, songs, videos } from "./data/content.js";

const interests = [
  {
    name: "In bloom",
    kicker: "HER KIND OF ROMANCE",
    detail: "Tulips, lilies & little things that make a room feel like spring.",
    icon: Flower2,
    tone: "flower",
    stamp: "FLEURS",
    art: [0, 1],
  },
  {
    name: "Somewhere else",
    kicker: "A PASSPORT FULL OF POSSIBILITIES",
    detail: "Tokyo to Paris, Prague to the places still waiting to be found.",
    icon: MapPin,
    tone: "travel",
    stamp: "POSTCARD",
    art: [2, 3, 4],
  },
  {
    name: "The finer things",
    kicker: "DRESSED LIKE A DAYDREAM",
    detail: "Old-world silhouettes, considered details, and a little pink.",
    icon: Sparkles,
    tone: "fashion",
    stamp: "ATELIER",
    art: [6],
  },
  {
    name: "Match point",
    kicker: "POISE UNDER PRESSURE",
    detail: "A love for the game, the rhythm, and the moment before the serve.",
    icon: Heart,
    tone: "tennis",
    stamp: "COURT 01",
    art: [5],
  },
  {
    name: "The big picture",
    kicker: "A MIND FOR WHAT'S NEXT",
    detail: "Curiosity, ambition, and a sharp eye for the numbers.",
    icon: BriefcaseBusiness,
    tone: "finance",
    stamp: "EST. FUTURE",
    artImage: "/photos/fav/editorial/references/money-notes.png",
  },
  {
    name: "Her food favourites",
    kicker: "THE THINGS SHE LOVES",
    detail: "Matcha, pasta, pizza, ramen & tiramisu.",
    icon: Utensils,
    tone: "food",
    stamp: "BON APPÉTIT",
    artImages: [
      "/photos/fav/pasta.jpeg",
      "/photos/fav/pizza.jpeg",
      "/photos/fav/ramen.jpeg",
    ],
  },
];

function useActiveChapter() {
  const [active, setActive] = useState("cover");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    chapters.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function Navigation({ active }) {
  const [open, setOpen] = useState(false);

  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  }

  return (
    <>
      <header className="topbar">
        <button className="wordmark" onClick={() => goTo("cover")} aria-label="Back to cover">
          <span className="wordmark-monogram">P</span>
          <span>THE PRINCESS DIARIES</span>
        </button>
        <span className="topbar-edition">A BIRTHDAY EDITION <span>✳</span> 01 / 01</span>
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      <nav className={`chapter-nav ${open ? "chapter-nav-open" : ""}`} aria-label="Magazine chapters">
        <span className="nav-caption">IN THIS EDITION</span>
        {chapters.map((chapter) => (
          <button
            key={chapter.id}
            className={`nav-link ${active === chapter.id ? "nav-link-active" : ""}`}
            onClick={() => goTo(chapter.id)}
            aria-current={active === chapter.id ? "location" : undefined}
          >
            <span className="nav-number">{chapter.number}</span>
            <span>{chapter.label}</span>
          </button>
        ))}
        <span className="nav-flourish">with love, always <span>♡</span></span>
      </nav>
    </>
  );
}

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span className="eyebrow-star">✳</span>{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      <span className="section-number">{number} <span>—</span> 05</span>
    </div>
  );
}

function ArtDirection({ chapter }) {
  return (
    <div className={`art-direction art-direction-${chapter}`} aria-hidden="true">
      {aestheticArtDirection[chapter].map((image, index) => (
        <img
          className={`art-direction-image art-direction-image-${index + 1}`}
          src={image.src}
          alt=""
          key={image.source}
          loading={chapter === "cover" ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
    </div>
  );
}

function PhotoArtwork({ index }) {
  return (
    <div className={`photo-artwork photo-artwork-${index + 1}`} aria-hidden="true">
      <span className="artwork-orbit" />
      <span className="artwork-sun" />
      <span className="artwork-stem artwork-stem-one" />
      <span className="artwork-stem artwork-stem-two" />
      <span className="artwork-label">{["PORTRAIT STUDY", "A NOTE IN THE MARGINS", "SOMEWHERE, SOMEDAY", "KEPT CLOSE"][index]}</span>
      <span className="artwork-numeral">0{index + 1}</span>
    </div>
  );
}

function GirlSection({ onOpenPhoto, onPlaySong, onOpenVideo }) {
  return (
    <section className="chapter girl-section" id="the-girl">
      <ArtDirection chapter="girl" />
      <div className="gallery-floral-accents" aria-hidden="true">
        <img
          className="gallery-floral-accent gallery-floral-accent-lilies"
          src={aestheticArtDirection.universe[1].src}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="chapter-inner">
        <SectionHeading
          eyebrow="A STUDY IN HER"
          title={<>The girl<br /><em>in every frame.</em></>}
          description="A little gallery for the moments that make her, her."
          number="02"
        />
        <div className="gallery-grid">
          {photographs.map((photo, index) => {
            const song = songs.find((entry) => entry.photoId === photo.id);
            return (
              <button
                className={`gallery-photo gallery-photo-${index + 1} ${index < 4 ? "gallery-photo-polaroid" : ""} ${song ? "gallery-photo-has-song" : ""}`}
                key={photo.id}
                onClick={() => {
                  if (song) onPlaySong(song);
                  onOpenPhoto(index);
                }}
                aria-label={`${song ? `Play or pause ${song.title} and open photograph` : "Open photograph"}: ${photo.caption}`}
              >
                <span className="polaroid-image">
                  <img src={photo.image} alt={photo.alt} loading="lazy" decoding="async" />
                  <span className="photo-corner">✳</span>
                  {song && <span className="photo-music-note" aria-hidden="true"><Music2 size={13} /></span>}
                </span>
                <span className="polaroid-caption">{photo.caption}</span>
                <span className="polaroid-note">{photo.note}</span>
              </button>
            );
          })}
          <img
            className="gallery-paris-scene"
            src={aestheticArtDirection.galleryScene[0].src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="gallery-handwritten">the best things are kept close <span>♡</span></p>
        <div className="moving-memories">
          <div className="moving-memories-heading">
            <p className="eyebrow"><span className="eyebrow-star">✳</span>CLIPS FROM THE CAMERA ROLL</p>
            <h3>A little more<br /><em>in motion.</em></h3>
            <p>Two small moments, just as they were captured.</p>
          </div>
          <div className="filmstrip">
            {videos.map((video, index) => (
              <figure className={`film-frame film-frame-${index + 1}`} key={video.id}>
                <button
                  className="film-frame-video"
                  style={{ "--video-ratio": video.aspectRatio }}
                  onClick={() => onOpenVideo(video)}
                  aria-label={`Play video: ${video.caption}`}
                >
                  <img src={video.poster} alt="" loading="lazy" decoding="async" />
                  <span className="film-frame-play" aria-hidden="true"><Play size={19} fill="currentColor" /></span>
                </button>
                <figcaption>{video.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CinematicPlayer({ video, onClose }) {
  const videoRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackError, setPlaybackError] = useState("");

  useEffect(() => {
    const scrollY = window.scrollY;
    const body = document.body;
    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };
    const returnFocus = document.activeElement;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    body.style.paddingRight = `${scrollbarWidth}px`;
    closeButtonRef.current?.focus();

    function onKeyDown(event) {
      if (event.key === "Escape") {
        videoRef.current?.pause();
        onClose(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      Object.assign(body.style, previousStyles);
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, scrollY);
      root.style.scrollBehavior = previousScrollBehavior;
      returnFocus?.focus({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const player = videoRef.current;
    if (!player) return;
    player.play().catch((error) => {
      const detail = error instanceof Error ? error.message : "Playback is unavailable.";
      setPlaybackError(`The video could not start: ${detail}`);
    });
  }, [video.src]);

  function togglePlayback() {
    const player = videoRef.current;
    if (!player) return;
    if (player.paused) {
      player.play().then(() => setPlaybackError("")).catch((error) => {
        const detail = error instanceof Error ? error.message : "Playback is unavailable.";
        setPlaybackError(`The video could not start: ${detail}`);
      });
    } else {
      player.pause();
    }
  }

  function closePlayer() {
    videoRef.current?.pause();
    onClose(null);
  }

  return (
    <motion.div
      className="cinematic-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closePlayer();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Video: ${video.caption}`}
    >
      <div className="cinematic-topbar">
        <span className="cinematic-kicker">A LITTLE MORE IN MOTION</span>
        <button className="cinematic-close" ref={closeButtonRef} onClick={closePlayer} aria-label="Close video player">
          <X size={20} />
        </button>
      </div>
      <div className="cinematic-stage">
        <video
          ref={videoRef}
          className="cinematic-video"
          src={video.src}
          poster={video.poster}
          style={{ "--video-ratio": video.aspectRatio }}
          autoPlay
          playsInline
          preload="auto"
          muted={isMuted}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => setPlaybackError("This video could not be loaded. Check that the video file is available and try again.")}
        />
        {playbackError && <p className="cinematic-error" role="status">{playbackError}</p>}
      </div>
      <div className="cinematic-controls" aria-label="Video controls">
        <button className="cinematic-control-button" onClick={togglePlayback} aria-label={isPlaying ? "Pause video" : "Play video"}>
          {isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
        </button>
        <button
          className="cinematic-control-button"
          onClick={() => setIsMuted((muted) => !muted)}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted || volume === 0 ? <VolumeX size={19} /> : <Volume2 size={19} />}
        </button>
        <input
          className="cinematic-volume"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => {
            const nextVolume = Number(event.target.value);
            setVolume(nextVolume);
            if (nextVolume > 0) setIsMuted(false);
          }}
          aria-label="Video volume"
          aria-valuetext={`${Math.round(volume * 100)}%`}
        />
        <span className="cinematic-caption">{video.caption}</span>
      </div>
    </motion.div>
  );
}

function Lightbox({ photoIndex, setPhotoIndex, onClose }) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") setPhotoIndex((photoIndex + 1) % photographs.length);
      if (event.key === "ArrowLeft") setPhotoIndex((photoIndex - 1 + photographs.length) % photographs.length);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, photoIndex, setPhotoIndex]);
  const photo = photographs[photoIndex];
  return (
    <motion.div className="lightbox-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="lightbox-card" initial={{ y: 18, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: 0.98 }} onClick={(event) => event.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close photograph"><X size={20} /></button>
        <button className="lightbox-arrow lightbox-prev" onClick={() => setPhotoIndex((photoIndex - 1 + photographs.length) % photographs.length)} aria-label="Previous photograph"><ArrowLeft size={18} /></button>
        <div className="lightbox-image"><img src={photo.image} alt={photo.alt} decoding="async" /></div>
        <p className="lightbox-caption">{photo.caption}</p>
        <button className="lightbox-arrow lightbox-next" onClick={() => setPhotoIndex((photoIndex + 1) % photographs.length)} aria-label="Next photograph"><ArrowRight size={18} /></button>
      </motion.div>
    </motion.div>
  );
}

function UniverseSection() {
  return (
    <section className="chapter universe-section" id="universe">
      <ArtDirection chapter="letters" />
      <div className="chapter-inner">
        <img
          className="universe-portrait"
          src="/photos/Ritika/special.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        <SectionHeading
          eyebrow="ALL THE THINGS SHE LOVES"
          title={<>A universe,<br /><em>entirely her own.</em></>}
          description="Six little windows into the things that make her world feel like hers."
          number="03"
        />
        <div className="universe-grid">
          {interests.map((interest, index) => {
            const Icon = interest.icon;
            return (
              <motion.article className={`universe-card universe-${interest.tone}`} key={interest.name} whileHover={{ y: -5 }} transition={{ duration: 0.25 }}>
                {(interest.art || interest.artImage || interest.artImages) && (
                  <div className={`universe-artwork universe-artwork-${interest.tone}`} aria-hidden="true">
                    {interest.artImages ? (
                      interest.artImages.map((src, artIndex) => (
                        <img className={`universe-artwork-image universe-artwork-image-${artIndex + 1}`} src={src} alt="" key={src} loading="lazy" decoding="async" />
                      ))
                    ) : interest.artImage ? (
                      <img className="universe-artwork-image" src={interest.artImage} alt="" loading="lazy" decoding="async" />
                    ) : interest.art.map((imageIndex, artIndex) => {
                      const image = aestheticArtDirection.universe[imageIndex];
                      return <img className={`universe-artwork-image universe-artwork-image-${artIndex + 1}`} src={image.src} alt="" key={image.source} loading="lazy" decoding="async" />;
                    })}
                  </div>
                )}
                <span className="universe-stamp">{interest.stamp}</span>
                <span className="universe-index">0{index + 1}</span>
                {!interest.artImage && !interest.artImages && <div className="universe-icon"><Icon size={28} strokeWidth={1.15} /></div>}
                <div className="universe-copy">
                  <p className="eyebrow">{interest.kicker}</p>
                  <h3>{interest.name}</h3>
                  <p>{interest.detail}</p>
                </div>
                {interest.tone === "travel" && <span className="travel-route">PARIS <span>· · · · ·</span> TOKYO</span>}
                {interest.tone === "tennis" && <span className="court-line" />}
              </motion.article>
            );
          })}
        </div>
        <p className="universe-footnote">COLLECTED WITH ADMIRATION <span>✳</span></p>
      </div>
    </section>
  );
}

function MusicSection({ activeTrack, playing, progress, duration, volume, error, onPlayRecording, onSeek, onVolumeChange, onChooseRecording }) {
  const fileInputRef = useRef(null);
  const recordingIsActive = activeTrack?.kind === "recording";
  const recordingProgress = recordingIsActive ? progress : 0;
  const recordingDuration = recordingIsActive ? duration : 0;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  }

  return (
    <section className="chapter soundtrack-section" id="soundtrack">
      <ArtDirection chapter="soundtrack" />
      <div className="chapter-inner">
        <SectionHeading
          eyebrow="A SIDE / B SIDE"
          title={<>The soundtrack<br /><em>of her world.</em></>}
          description="A little piece of her voice, kept here like a note tucked inside the pages."
          number="04"
        />
        <div className="record-layout">
          <div className="record-stage">
            <div className={`cassette ${recordingIsActive && playing ? "cassette-playing" : ""}`} aria-hidden="true">
              <span className="cassette-screw cassette-screw-one" />
              <span className="cassette-screw cassette-screw-two" />
              <div className="cassette-label">
                <span>THE PRINCESS DIARIES · SIDE A</span>
                <strong>{recordingIsActive ? activeTrack.title : personalRecording.title}</strong>
                <div className="cassette-window">
                  <span className="cassette-reel cassette-reel-one"><i /></span>
                  <span className="cassette-tape" />
                  <span className="cassette-reel cassette-reel-two"><i /></span>
                </div>
                <span>RECORDED WITH LOVE · R</span>
              </div>
              <div className="cassette-details"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              <span className="cassette-screw cassette-screw-three" />
              <span className="cassette-screw cassette-screw-four" />
            </div>
            <span className="record-spark record-spark-one">✳</span>
            <span className="record-spark record-spark-two">✦</span>
            <span className="record-note">a voice note<br />to keep close</span>
          </div>
          <div className="player-panel">
            <p className="eyebrow"><Headphones size={14} /> A VOICE, KEPT CLOSE</p>
            <h3>{recordingIsActive ? activeTrack.title : personalRecording.title}</h3>
            <p className="track-artist">Her own voice, saved for a quiet moment. Press play whenever you want to hear her again.</p>
            <div className={`track-wave ${recordingIsActive && playing ? "track-wave-playing" : ""}`} aria-hidden="true">{Array.from({ length: 38 }, (_, index) => <i key={index} style={{ "--bar": `${8 + ((index * 17 + 11) % 28)}px` }} />)}</div>
            <div className="progress-row">
              <span>{formatTime(recordingProgress)}</span>
              <input aria-label="Voice recording progress" type="range" min="0" max={recordingDuration || 0} step="0.1" value={Math.min(recordingProgress, recordingDuration || 0)} disabled={!recordingIsActive || !recordingDuration} onChange={(event) => onSeek(Number(event.target.value))} />
              <span>{formatTime(recordingDuration)}</span>
            </div>
            <div className="player-controls">
              <button className="play-button" onClick={onPlayRecording} aria-label={recordingIsActive && playing ? "Pause her voice recording" : "Play her voice recording"}>
                {recordingIsActive && playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
              </button>
              <span className="play-label">{recordingIsActive && playing ? "HER VOICE, PLAYING" : recordingIsActive ? "RESUME HER NOTE" : "PLAY HER NOTE"}</span>
              <label className="volume-control" aria-label="Volume">
                <Volume2 size={16} />
                <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => onVolumeChange(Number(event.target.value))} aria-label="Volume" />
              </label>
            </div>
            {error && <p className="player-error" role="alert">{error}</p>}
            <button className="add-track-button" onClick={() => fileInputRef.current?.click()}>
              CHOOSE ANOTHER RECORDING <span>＋</span>
            </button>
            <input
              ref={fileInputRef}
              className="visually-hidden"
              type="file"
              accept="audio/*,.mp3,.m4a,.mp4,.wav"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) onChooseRecording(file);
                event.target.value = "";
              }}
            />
          </div>
        </div>
        <p className="music-footnote">A LITTLE NOTE IN HER OWN VOICE · NO AUTOPLAY <span>♡</span></p>
      </div>
    </section>
  );
}

function Envelope({ opened, onOpen }) {
  return (
    <button className={`envelope ${opened ? "envelope-open" : ""}`} onClick={onOpen} aria-label={opened ? "Close the birthday letter" : "Open the birthday letter"}>
      <span className="envelope-letter">
        <span className="envelope-letter-top">TO MY FAVORITE PERSON</span>
        <span className="envelope-letter-title">A letter<br />for you.</span>
        <span className="envelope-letter-bottom">WITH ALL MY LOVE <span>♡</span></span>
      </span>
      <span className="envelope-body" />
      <span className="envelope-flap" />
      <span className="envelope-seal">R</span>
    </button>
  );
}

function FinalSection() {
  const [opened, setOpened] = useState(false);
  return (
    <section className="chapter final-section" id="final-chapter">
      <ArtDirection chapter="finalChapter" />
      <div className="final-inner">
        <p className="eyebrow"><span className="eyebrow-star">✳</span>THE LAST PAGE, FOR NOW</p>
        <h2>To be continued,<br /><em>beautifully.</em></h2>
        <p className="final-intro">Some things are best said in a letter. This one is waiting for yours.</p>
        <Envelope opened={opened} onOpen={() => setOpened(!opened)} />
        <AnimatePresence>
          {opened && (
            <motion.div className="letter-reveal" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.35 }}>
              <span className="letter-reveal-kicker">A LETTER FOR RITIKA</span>
              {birthdayLetter
                ? birthdayLetter
                    .trim()
                    .split(/\n\s*\n/)
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))
                : <p>Your birthday letter will live here, in your own words.</p>}
              <span className="letter-reveal-signature">with all my love, always <span>♡</span></span>
            </motion.div>
          )}
        </AnimatePresence>
        {!opened && <p className="envelope-prompt">TAP TO OPEN YOUR LETTER <ArrowDown size={13} /></p>}
        <div className="final-colophon"><span>THE PRINCESS DIARIES</span><span>MADE WITH LOVE, FOR RITIKA</span><span>END OF ISSUE 01 <Heart size={12} /></span></div>
      </div>
    </section>
  );
}

function CoverSection() {
  function enter() {
    document.getElementById("the-girl")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="cover-section" id="cover">
      <div className="cover-paper">
        <ArtDirection chapter="cover" />
        <div className="cover-masthead">
          <span>AN EDITION MADE JUST FOR YOU</span>
          <span>ISSUE NO. 01 <i>✳</i> THE BIRTHDAY ISSUE</span>
        </div>
        <div className="cover-title-wrap">
          <span className="cover-overline">THE</span>
          <h1>Princess<br /><em>Diaries</em></h1>
          <span className="cover-deck">A LITTLE BOOK OF EVERYTHING<br />THAT MAKES YOU, YOU.</span>
        </div>
        <div className="cover-still-life">
          <span className="still-life-halo" />
          <figure className="cover-photo">
            <img src={coverPortrait.image} alt={coverPortrait.alt} fetchpriority="high" decoding="async" />
            <figcaption>RITIKA · A PORTRAIT</figcaption>
          </figure>
          <span className="cover-photo-flourish" aria-hidden="true">✳</span>
        </div>
        <div className="cover-side-note"><span>FOR RITIKA,</span><span>WITH LOVE</span></div>
        <div className="cover-bottom">
          <span>FASHION <i>·</i> FLOWERS <i>·</i> FARAWAY PLACES</span>
          <button onClick={enter}>ENTER THE DIARIES <ArrowRight size={15} /></button>
          <span>THE WORLD, THROUGH HER EYES</span>
        </div>
        <span className="cover-issue-seal">A<br /><i>♡</i><br />R</span>
      </div>
      <span className="cover-sideways">A KEEPSAKE IN FIVE CHAPTERS</span>
    </section>
  );
}

export default function App() {
  const active = useActiveChapter();
  const [photoIndex, setPhotoIndex] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const audioRef = useRef(null);
  const activeTrackRef = useRef(null);
  const activeObjectUrlRef = useRef("");
  const playRequestRef = useRef(0);
  const [activeTrack, setActiveTrack] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [audioError, setAudioError] = useState("");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    const updateTime = () => setProgress(audio.currentTime || 0);
    const updateDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnded = () => {
      setProgress(audio.duration || 0);
      setPlaying(false);
    };
    const onError = () => {
      const title = activeTrackRef.current?.title ?? "This audio";
      setAudioError(`${title} could not be loaded. Check that the audio file is available and try again.`);
      setPlaying(false);
    };
    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      if (activeObjectUrlRef.current) URL.revokeObjectURL(activeObjectUrlRef.current);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  async function playTrack(nextTrack) {
    const audio = audioRef.current;
    if (!audio) return;
    const currentTrack = activeTrackRef.current;
    const sameTrack = currentTrack?.id === nextTrack.id && currentTrack.src === nextTrack.src;
    const requestId = ++playRequestRef.current;
    setAudioError("");

    if (sameTrack && !audio.paused) {
      audio.pause();
      setPlaying(false);
      return;
    }

    if (!sameTrack) {
      audio.pause();
      const previousObjectUrl = activeObjectUrlRef.current;
      activeTrackRef.current = nextTrack;
      setActiveTrack(nextTrack);
      setProgress(0);
      setDuration(0);
      setPlaying(false);
      audio.src = nextTrack.src;
      audio.load();
      activeObjectUrlRef.current = nextTrack.objectUrl ?? "";
      if (previousObjectUrl) URL.revokeObjectURL(previousObjectUrl);
    } else if (audio.ended) {
      audio.currentTime = 0;
    }

    try {
      await audio.play();
      if (playRequestRef.current === requestId) setPlaying(true);
    } catch (playError) {
      if (playRequestRef.current !== requestId) return;
      setPlaying(false);
      const detail = playError instanceof Error ? playError.message : "Playback is unavailable.";
      setAudioError(`${nextTrack.title} could not be played: ${detail}`);
    }
  }

  function chooseRecording(file) {
    const objectUrl = URL.createObjectURL(file);
    playTrack({
      id: `recording-${Date.now()}`,
      title: file.name.replace(/\.[^.]+$/, ""),
      src: objectUrl,
      objectUrl,
      kind: "recording",
    });
  }

  function seekAudio(time) {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) {
      audio.currentTime = time;
      setProgress(time);
    }
  }

  function changeVolume(nextVolume) {
    setVolume(nextVolume);
    if (audioRef.current) audioRef.current.volume = nextVolume;
  }

  function closePhoto() {
    setPhotoIndex(null);
    if (activeTrackRef.current?.kind !== "gallery") return;
    playRequestRef.current += 1;
    audioRef.current?.pause();
    setPlaying(false);
  }

  return (
    <>
      <Navigation active={active} />
      <main>
        <CoverSection />
        <GirlSection
          onOpenPhoto={setPhotoIndex}
          onPlaySong={(song) => playTrack({ ...song, kind: "gallery" })}
          onOpenVideo={setActiveVideo}
        />
        <UniverseSection />
        <MusicSection
          activeTrack={activeTrack}
          playing={playing}
          progress={progress}
          duration={duration}
          volume={volume}
          error={audioError}
          onPlayRecording={() => playTrack({ ...personalRecording, id: "personal-voice-recording", kind: "recording" })}
          onSeek={seekAudio}
          onVolumeChange={changeVolume}
          onChooseRecording={chooseRecording}
        />
        <FinalSection />
      </main>
      <AnimatePresence>
        {photoIndex !== null && <Lightbox photoIndex={photoIndex} setPhotoIndex={setPhotoIndex} onClose={closePhoto} />}
        {activeVideo !== null && <CinematicPlayer video={activeVideo} onClose={setActiveVideo} />}
      </AnimatePresence>
      <a className="back-to-top" href="#cover" aria-label="Back to cover"><ArrowDown size={16} /></a>
      <audio ref={audioRef} className="visually-hidden" preload="metadata" />
      {activeTrack?.kind === "gallery" && (
        <aside className="gallery-audio-player" aria-label={`Gallery song ${activeTrack.title}`}>
          <Music2 size={16} aria-hidden="true" />
          <span><small>{audioError ? "TRACK UNAVAILABLE" : playing ? "NOW PLAYING" : "PAUSED"}</small>{activeTrack.title}</span>
          <button onClick={() => playTrack(activeTrack)} aria-label={audioError ? `Try ${activeTrack.title} again` : playing ? `Pause ${activeTrack.title}` : `Resume ${activeTrack.title}`}>
            {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          </button>
        </aside>
      )}
    </>
  );
}
