document.addEventListener("DOMContentLoaded", () => {
  const widgetContainer = document.getElementById("widget-container");
  const playerContainer = document.getElementById("player-container");
  const doorLeft = document.getElementById("door-left");
  const doorRight = document.getElementById("door-right");

  const minimizeBtn = document.getElementById("minimize-btn");
  const miniAlbumBtn = document.getElementById("mini-album-btn");

  const audio = document.getElementById("audio-track");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const loopBtn = document.getElementById("loop-btn");
  const shuffleBtn = document.getElementById("shuffle-btn");
  const volumeBtn = document.getElementById("volume-btn");
  const volumeIcon = document.getElementById("volume-icon");

  const progressBar = document.getElementById("progress-bar");
  const volumeBar = document.getElementById("volume-bar");
  const currentTimeEl = document.getElementById("current-time");
  const totalTimeEl = document.getElementById("total-time");

  const playlistEl = document.getElementById("playlist");
  const songTitleEl = document.getElementById("song-title");
  const currentAlbumArt = document.getElementById("current-album-art");
  const coverBg = document.getElementById("cover-bg");
  const miniCoverImg = document.getElementById("mini-cover-img");

  const DEFAULT_COVER = "img/1.jpg";

  const coverCache = new Map();

  const playSvg = `<path d="M8 5v14l11-7z"/>`;
  const pauseSvg = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
  const volumeHighSvg = `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`;
  const volumeMuteSvg = `<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;

  let tracks = [];
  let playlistItems = [];
  let currentIndex = 0;
  let isShuffle = false;
  let giftOpened = false;

  if (!audio) {
    console.error("No se encontró el elemento #audio-track en el DOM.");
    if (songTitleEl) songTitleEl.textContent = "Falta <audio id='audio-track'>";
    return;
  }

  // --- APERTURA ÚNICA ---
  const openGift = () => {
    if (!giftOpened && playerContainer) {
      giftOpened = true;
      playerContainer.classList.add("gift-opened");
      setTimeout(() => {
        playerContainer.classList.add("gift-removed");
      }, 1400);
    }
  };

  doorLeft?.addEventListener("click", openGift);
  doorRight?.addEventListener("click", openGift);

  // --- MINIMIZAR ---
  minimizeBtn?.addEventListener("click", () => {
    widgetContainer?.classList.add("is-minimized");
  });

  miniAlbumBtn?.addEventListener("click", () => {
    widgetContainer?.classList.remove("is-minimized");
  });

  // --- CARÁTULAS ---
  const applyCover = (coverUrl) => {
    const finalCover = coverUrl || DEFAULT_COVER;
    if (currentAlbumArt) currentAlbumArt.src = finalCover;
    if (coverBg) coverBg.src = finalCover;
    if (miniCoverImg) miniCoverImg.src = finalCover;
  };

  const getEmbeddedCover = (url) =>
    new Promise((resolve) => {
      if (!window.jsmediatags) return resolve(null);
      const fullUrl = new URL(encodeURI(url), window.location.href).href;

      window.jsmediatags.read(fullUrl, {
        onSuccess: (tag) => {
          const picture = tag?.tags?.picture;
          if (!picture?.data?.length) return resolve(null);

          const bytes = picture.data;
          const chunkSize = 0x8000;
          let binary = "";
          for (let i = 0; i < bytes.length; i += chunkSize) {
            binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
          }
          const base64 = btoa(binary);
          const format = picture.format || "image/jpeg";
          resolve(`data:${format};base64,${base64}`);
        },
        onError: () => resolve(null),
      });
    });

  const resolveTrackCover = async (track) => {
    if (coverCache.has(track.src)) {
      return coverCache.get(track.src);
    }

    const embedded = await getEmbeddedCover(track.src);
    if (embedded) {
      coverCache.set(track.src, embedded);
      return embedded;
    }

    if (track.cover && !track.cover.includes("picsum.photos/id/1025")) {
      coverCache.set(track.src, track.cover);
      return track.cover;
    }

    const fallback = track.cover || DEFAULT_COVER;
    coverCache.set(track.src, fallback);
    return fallback;
  };

  // --- REPRODUCCIÓN ---
  const safePlay = () => {
    audio.play().catch((err) => console.warn("No se pudo reproducir el audio:", err));
  };

  const loadSong = async (index) => {
    if (!tracks.length) return;
    currentIndex = (index + tracks.length) % tracks.length;
    const track = tracks[currentIndex];

    playlistItems.forEach((li, i) => li.classList.toggle("active", i === currentIndex));
    playlistItems[currentIndex]?.scrollIntoView({ block: "nearest" });

    audio.src = encodeURI(track.src);
    if (songTitleEl) songTitleEl.textContent = track.title;

    if (progressBar) progressBar.value = 0;
    if (currentTimeEl) currentTimeEl.textContent = "0:00";
    if (totalTimeEl) totalTimeEl.textContent = "0:00";

    applyCover(track.cover || DEFAULT_COVER);
    const resolveTrackCover = async (track) => {
  return track.cover && !track.cover.includes("picsum.photos")
    ? track.cover
    : DEFAULT_COVER;
};



  };

  const playNext = () => {
    if (!tracks.length) return;
    const nextIdx = isShuffle
      ? Math.floor(Math.random() * tracks.length)
      : (currentIndex + 1) % tracks.length;
    loadSong(nextIdx);
    safePlay();
  };

  const playPrev = () => {
    if (!tracks.length) return;
    const prevIdx = isShuffle
      ? Math.floor(Math.random() * tracks.length)
      : (currentIndex - 1 + tracks.length) % tracks.length;
    loadSong(prevIdx);
    safePlay();
  };

  const renderPlaylist = (data) => {
    tracks = Array.isArray(data) ? data : [];
    if (!playlistEl) return;

    playlistEl.innerHTML = "";
    tracks.forEach((track, idx) => {
      const li = document.createElement("li");
      li.textContent = track.title;
      if (idx === 0) li.classList.add("active");
      li.addEventListener("click", () => {
        loadSong(idx);
        safePlay();
      });
      playlistEl.appendChild(li);
    });

    playlistItems = Array.from(playlistEl.querySelectorAll("li"));
    if (tracks.length > 0) {
      loadSong(0);
    } else if (songTitleEl) {
      songTitleEl.textContent = "Sin canciones";
    }
  };

  fetch("music/playlist.json", { cache: "no-store" })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(renderPlaylist)
    .catch((err) => {
      console.error("Error cargando playlist.json:", err);
      if (songTitleEl) songTitleEl.textContent = "Error al cargar lista";
    });

  // --- CONTROLES ---
  nextBtn?.addEventListener("click", playNext);
  prevBtn?.addEventListener("click", playPrev);

  audio.addEventListener("ended", () => {
    if (!audio.loop) playNext();
  });

  playPauseBtn?.addEventListener("click", () => {
    if (!audio.src) return;
    if (audio.paused) safePlay();
    else audio.pause();
  });

  audio.addEventListener("play", () => {
    const playIcon = document.getElementById("play-icon");
    if (playIcon) playIcon.innerHTML = pauseSvg;
    widgetContainer?.classList.add("is-playing");
  });

  audio.addEventListener("pause", () => {
    const playIcon = document.getElementById("play-icon");
    if (playIcon) playIcon.innerHTML = playSvg;
    widgetContainer?.classList.remove("is-playing");
  });

  volumeBtn?.addEventListener("click", () => {
    audio.muted = !audio.muted;
    if (volumeIcon) volumeIcon.innerHTML = audio.muted ? volumeMuteSvg : volumeHighSvg;
    volumeBtn.classList.toggle("active", audio.muted);
  });

  volumeBar?.addEventListener("input", () => {
    audio.volume = Number(volumeBar.value);
    if (audio.volume === 0) {
      audio.muted = true;
      if (volumeIcon) volumeIcon.innerHTML = volumeMuteSvg;
    } else {
      audio.muted = false;
      if (volumeIcon) volumeIcon.innerHTML = volumeHighSvg;
      volumeBtn?.classList.remove("active");
    }
  });

  loopBtn?.addEventListener("click", () => {
    audio.loop = !audio.loop;
    loopBtn.classList.toggle("active", audio.loop);
  });

  shuffleBtn?.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
  });

  // --- TIEMPO ---
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  audio.addEventListener("loadedmetadata", () => {
    if (progressBar) progressBar.max = Math.floor(audio.duration) || 0;
    if (totalTimeEl) totalTimeEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    if (progressBar) progressBar.value = Math.floor(audio.currentTime) || 0;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
  });

  progressBar?.addEventListener("input", () => {
    audio.currentTime = Number(progressBar.value);
  });
});
