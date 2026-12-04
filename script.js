document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. ENVELOPE OPENING & BACKGROUND MUSIC
  ========================================================== */
  const envelopeOverlay = document.getElementById("envelope-overlay");
  const envelope = document.querySelector(".envelope");
  const waxSeal = document.getElementById("wax-seal");
  const skipBtn = document.getElementById("skip-btn");
  const bgMusic = document.getElementById("bg-music");
  const audioToggle = document.getElementById("audio-toggle");
  const iconSoundOn = document.getElementById("icon-sound-on");
  const iconSoundOff = document.getElementById("icon-sound-off");

  let isPlaying = false;

  function playMusic() {
    if (!bgMusic) return;
    bgMusic.muted = false;
    bgMusic
      .play()
      .then(() => {
        isPlaying = true;
        iconSoundOn.classList.remove("hidden");
        iconSoundOff.classList.add("hidden");
      })
      .catch(() => {
        isPlaying = false;
        iconSoundOn.classList.add("hidden");
        iconSoundOff.classList.remove("hidden");
      });
  }

  audioToggle.addEventListener("click", () => {
    if (isPlaying) {
      bgMusic.pause();
      isPlaying = false;
      iconSoundOn.classList.add("hidden");
      iconSoundOff.classList.remove("hidden");
    } else {
      playMusic();
    }
  });
// ==================== TWO-SONG PLAYLIST TRANSITION ====================
  const secondSongFile = "music-2.mp3"; // Make sure this matches your 2nd MP3 filename
  let hasSwitchedToSecondSong = false;

  if (bgMusic) {
    bgMusic.loop = false; // Ensure 1st song finishes instead of looping

    bgMusic.addEventListener("ended", () => {
      if (!hasSwitchedToSecondSong) {
        hasSwitchedToSecondSong = true;
        bgMusic.src = secondSongFile;
        bgMusic.loop = true; // Loop the main song once it starts
        bgMusic.play().catch(() => {
          isPlaying = false;
        });
      }
    });
  }
  
  function openInvitation() {
    playMusic();
    envelope.classList.add("is-open");

    setTimeout(() => {
      envelopeOverlay.classList.add("fade-out");
    }, 1800);
  }

  waxSeal.addEventListener("click", openInvitation);

  skipBtn.addEventListener("click", () => {
    playMusic();
    envelopeOverlay.classList.add("fade-out");
  });

  /* =========================================================
     2. HERO PHOTO CAROUSEL
  ========================================================== */
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".dot");
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((s) => s.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));
    currentSlide = index;
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
  }

  setInterval(() => {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }, 4500);

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.index));
    });
  });

  /* =========================================================
     3. LIVE COUNTDOWN & CALENDAR INTEGRATION
  ========================================================== */
  // Wedding Date: 20th March 2027, 10:00 AM WAT (UTC+1)
  const weddingDate = new Date("2027-03-20T10:00:00+01:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = weddingDate - now;

    if (diff <= 0) {
      document.getElementById("cd-days").textContent = "00";
      document.getElementById("cd-hours").textContent = "00";
      document.getElementById("cd-mins").textContent = "00";
      document.getElementById("cd-secs").textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / 1000 / 60) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Google Calendar Link (10:00 AM WAT = 09:00 UTC)
  const gCalBtn = document.getElementById("google-cal-btn");
  const eventTitle = encodeURIComponent("Nifemi & Ayomide Wedding (#Ayoifebegins)");
  const eventDetails = encodeURIComponent("Engagement: 10:00 AM | Reception: 1:00 PM | After Party: 6:00 PM. Colours: White, Burgundy, Baby Pink, Mint Green.");
  const eventLocation = encodeURIComponent("Amazing Grace Hotel and Events, Ado Ekiti");
  gCalBtn.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&dates=20270320T090000Z/20270320T220000Z&details=${eventDetails}&location=${eventLocation}`;

  // Apple / Outlook (.ics) Download
  document.getElementById("ics-cal-btn").addEventListener("click", () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "DTSTART:20270320T090000Z",
      "DTEND:20270320T220000Z",
      "SUMMARY:Nifemi & Ayomide Wedding (#Ayoifebegins)",
      "DESCRIPTION:Engagement: 10:00 AM | Reception: 1:00 PM | After Party: 6:00 PM.",
      "LOCATION:Amazing Grace Hotel and Events, Ado Ekiti",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Nifemi-and-Ayomide-Wedding.ics";
    link.click();
  });

 /* =========================================================
     4. RSVP FORM, QR PASS GENERATOR & WHATSAPP INTEGRATION
  ========================================================== */
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpFeedback = document.getElementById("rsvp-feedback");
  const qrPassCard = document.getElementById("qr-pass-card");
  const qrGuestName = document.getElementById("qr-guest-name");
  const qrGuestMeta = document.getElementById("qr-guest-meta");
  const qrCodeImg = document.getElementById("qr-code-img");
  const downloadQrBtn = document.getElementById("download-qr-btn");
  const newRsvpBtn = document.getElementById("new-rsvp-btn");
  const plannerWhatsAppNumber = "2348161293232"; // Replace with your WhatsApp number (e.g., 2348012345678)

  let latestPassId = "";
  let latestGuestName = "";

 const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbz-9-2uYwyCy6DoVhmvVlMZICyHnSJ8EIuQQci8CymAyih1XiQ1H09c8AVxRb66_1R8jg/exec";

  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guest-name").value.trim();
    const phone = document.getElementById("guest-phone").value.trim();
    const attend = document.getElementById("guest-attend").value;
    const wishes = document.getElementById("guest-wishes").value.trim();

    if (attend === "Regretfully Declines") {
      fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({
          name: name,
          phone: phone,
          attendance: attend,
          guests: 0,
          message: `[DECLINED] ${wishes}`
        })
      });

      rsvpFeedback.textContent = `Thank you, ${name}. Your response has been recorded and your warm wishes mean a lot to us.`;
      rsvpFeedback.classList.remove("hidden");
      rsvpForm.reset();
      return;
    }

    // Generate unique Pass ID (e.g. AYO-4921)
    const passId = "AYO-" + Math.floor(1000 + Math.random() * 9000);
    latestPassId = passId;
    latestGuestName = name;

    // Send confirmed guest & Pass ID inside Column F (Message)
    fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify({
        name: name,
        phone: phone,
        attendance: attend,
        guests: 1,
        message: `[${passId}] ${wishes}`
      })
    });

    // Text embedded inside the QR code for ushers to scan
    const qrPayload = [
      "WEDDING ACCESS PASS - #Ayoifebegins",
      `Pass ID: ${passId}`,
      `Guest: ${name}`,
      `Phone: ${phone}`,
      `Status: ${attend}`,
      "Venue: Amazing Grace Hotel & Events, Ado Ekiti",
      "Date: 20 March 2027"
    ].join("\n");

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(qrPayload)}`;

    qrGuestName.textContent = name.toUpperCase();
    qrGuestMeta.textContent = `PASS ID: ${passId} • ${phone}`;
    qrCodeImg.src = qrUrl;

    rsvpForm.classList.add("hidden");
    qrPassCard.classList.remove("hidden");
  });
  // Download QR Pass Image
  downloadQrBtn.addEventListener("click", async () => {
    try {
      const response = await fetch(qrCodeImg.src);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${latestGuestName.replace(/\s+/g, "_")}_${latestPassId}_Pass.png`;
      link.click();
    } catch {
      window.open(qrCodeImg.src, "_blank");
    }
  });

  // Allow registering another guest
  newRsvpBtn.addEventListener("click", () => {
    rsvpForm.reset();
    rsvpFeedback.classList.add("hidden");
    qrPassCard.classList.add("hidden");
    rsvpForm.classList.remove("hidden");
  });

  document.getElementById("rsvp-whatsapp-btn").addEventListener("click", () => {
    const name = document.getElementById("guest-name").value || "A Guest";
    const attend = document.getElementById("guest-attend").value;
    const wishes = document.getElementById("guest-wishes").value;
    const msg = encodeURIComponent(
      `Hello! RSVP for #Ayoifebegins:\nName: ${name}\nStatus: ${attend}\nMessage: ${wishes}`
    );
    window.open(`https://wa.me/${plannerWhatsAppNumber}?text=${msg}`, "_blank");
  });

  /* =========================================================
     5. ONE-CLICK COPY ACCOUNT NUMBER
  ========================================================== */
  const copyBtn = document.getElementById("copy-account-btn");
  const accountNum = document.getElementById("account-number").textContent.trim();

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(accountNum).then(() => {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = "COPIED TO CLIPBOARD!";
      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 2500);
    });
  });

  /* =========================================================
     6. FAQ ACCORDION
  ========================================================== */
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      item.classList.toggle("active");
    });
  });

  /* =========================================================
     7. SHARE ON WHATSAPP BUTTON
  ========================================================== */
  document.getElementById("share-whatsapp-btn").addEventListener("click", () => {
    const shareText = encodeURIComponent(
      `You are cordially invited to the wedding of Nifemi & Ayomide (#Ayoifebegins) on Saturday, 20th March 2027 at Amazing Grace Hotel and Events, Ado Ekiti! Tap here to view your invitation: ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${shareText}`, "_blank");
  });

  /* =========================================================
     8. SCROLL REVEAL ANIMATIONS
  ========================================================== */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});

/* =========================================================
     9. BRIDAL PARTY FILTER TABS & AUTO-SWIPE CAROUSELS
     ========================================================= */
  const squadTabs = document.querySelectorAll(".squad-tab");
  const squadCards = document.querySelectorAll(".squad-card");
  const squadCarousel = document.getElementById("squad-carousel");

  // Automatically hide cards whose photo file hasn't been uploaded yet
  document.querySelectorAll(".swipe-card img").forEach((img) => {
    img.addEventListener("error", () => {
      const card = img.closest(".swipe-card");
      if (card) {
        card.dataset.missing = "true";
        card.style.display = "none";
      }
    });
  });
// Interleave cards into a 1 Groomsman + 2 Bridesmaids rhythm for the "All" view
  if (squadCarousel) {
    const allCards = Array.from(squadCarousel.querySelectorAll(".squad-card"));
    const groomsmen = allCards.filter((c) => c.dataset.group === "groomsmen");
    const bridesmaids = allCards.filter((c) => c.dataset.group === "bridesmaids");
    const mixedOrder = [];

    let gIndex = 0;
    let bIndex = 0;

    while (gIndex < groomsmen.length || bIndex < bridesmaids.length) {
      if (gIndex < groomsmen.length) {
        mixedOrder.push(groomsmen[gIndex++]);
      }
      if (bIndex < bridesmaids.length) {
        mixedOrder.push(bridesmaids[bIndex++]);
      }
      if (bIndex < bridesmaids.length) {
        mixedOrder.push(bridesmaids[bIndex++]);
      }
    }

    mixedOrder.forEach((card) => squadCarousel.appendChild(card));
  }

  // Filter buttons (All / Groomsmen / Bridesmaids)
  squadTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      squadTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const filter = tab.dataset.filter;
      squadCards.forEach((card) => {
        if (card.dataset.missing === "true") {
          card.style.display = "none";
        } else if (filter === "all" || card.dataset.group === filter) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });

      if (squadCarousel) {
        squadCarousel.scrollTo({ left: 0, behavior: "smooth" });
      }
    });
  });

  // Auto-swipe + clickable hint (starts at Card 1 and only ticks when visible on screen)
  function setupAutoSwipe(carouselId, intervalMs) {
    const track = document.getElementById(carouselId);
    if (!track) return;

    // Force horizontal scroll back to the very first picture on load/refresh
    track.scrollLeft = 0;
    window.addEventListener("load", () => {
      track.scrollTo({ left: 0, behavior: "instant" });
    });

    let isPaused = false;
    let isInView = false;

    // Only auto-swipe when the guest actually scrolls to this section
    const viewObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInView = entry.isIntersecting;
        });
      },
      { threshold: 0.35 }
    );
    viewObserver.observe(track);

    function slideNext() {
      const visibleCards = Array.from(track.querySelectorAll(".swipe-card")).filter(
        (c) => c.style.display !== "none"
      );
      if (visibleCards.length <= 1) return;

      const cardStep = visibleCards[0].offsetWidth + 16; // card width + 16px gap
      const maxScroll = track.scrollWidth - track.clientWidth;

      if (track.scrollLeft + cardStep >= maxScroll - 10) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: cardStep, behavior: "smooth" });
      }
    }

    // Auto-swipe every few seconds only when visible and not touched
    setInterval(() => {
      if (isInView && !isPaused) {
        slideNext();
      }
    }, intervalMs);

    // Pause auto-swipe briefly when a guest touches or hovers over a card
    track.addEventListener("touchstart", () => (isPaused = true), { passive: true });
    track.addEventListener("touchend", () => {
      setTimeout(() => (isPaused = false), 3000);
    });
    track.addEventListener("mouseenter", () => (isPaused = true));
    track.addEventListener("mouseleave", () => (isPaused = false));

    // Make the "← Swipe to view more / meet the squad →" text clickable too!
    const hint = track.parentElement.querySelector(".swipe-hint");
    if (hint) {
      hint.style.cursor = "pointer";
      hint.addEventListener("click", slideNext);
    }
  }

  setupAutoSwipe("gallery-carousel", 2000);
  setupAutoSwipe("squad-carousel", 2000);

/* =========================================================
     10. PAUSE MUSIC ON EXIT & START AT TOP ON REFRESH
     ========================================================= */
 if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  function resetToTop() {
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (document.activeElement && document.activeElement !== document.body) {
      document.activeElement.blur();
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  resetToTop();
  window.addEventListener("load", () => {
    resetToTop();
    setTimeout(resetToTop, 50);
  });
  window.addEventListener("pageshow", resetToTop);

  function forceStopMusic() {
    const audio = document.getElementById("bg-music");
    if (audio && !audio.paused) {
      audio.pause();
      isPlaying = false;
      const onIcon = document.getElementById("icon-sound-on");
      const offIcon = document.getElementById("icon-sound-off");
      if (onIcon) onIcon.classList.add("hidden");
      if (offIcon) offIcon.classList.remove("hidden");
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden || document.visibilityState === "hidden") {
      forceStopMusic();
    }
  });

  window.addEventListener("pagehide", forceStopMusic);
  window.addEventListener("blur", forceStopMusic);
  window.addEventListener("beforeunload", forceStopMusic);
  document.addEventListener("freeze", forceStopMusic);


/* =========================================================
     11. COPY GUEST ALBUM LINK
     ========================================================= */
  const copyAlbumBtn = document.getElementById("copy-album-link");
  const photoDropBtn = document.getElementById("photo-drop-btn");

  if (copyAlbumBtn && photoDropBtn) {
    copyAlbumBtn.addEventListener("click", () => {
      const albumUrl = photoDropBtn.href;
      navigator.clipboard.writeText(albumUrl).then(() => {
        const originalText = copyAlbumBtn.textContent;
        copyAlbumBtn.textContent = "ALBUM LINK COPIED!";
        setTimeout(() => {
          copyAlbumBtn.textContent = originalText;
        }, 2500);
      });
    });
  }
