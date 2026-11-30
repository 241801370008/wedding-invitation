/**
 * WEDDING INVITATION INTERACTIVE JAVASCRIPT
 * Groom: Ch. Purushottam (Munna) | Bride: Shreya Singh
 * Date: December 11, 2026 | Location: Varalakshmi Nivas, Gollalapeta, Vizianagaram
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const envelopeCover = document.getElementById('envelopeCover');
  const openSealBtn = document.getElementById('openSealBtn');
  const silkCurtains = document.getElementById('silkCurtains');
  const weddingAudio = document.getElementById('weddingAudio');
  const floatingMusicBtn = document.getElementById('floatingMusicBtn');
  const desktopMuteBtn = document.getElementById('desktopMuteBtn');
  const desktopMusicText = document.getElementById('desktopMusicText');
  const viewToggleBtn = document.getElementById('viewToggleBtn');
  const viewToggleText = document.getElementById('viewToggleText');
  const whatsappShareBtn = document.getElementById('whatsappShareBtn');
  const quickShareBtn = document.getElementById('quickShareBtn');
  const quickRsvpBtn = document.getElementById('quickRsvpBtn');
  const quickVenueBtn = document.getElementById('quickVenueBtn');
  const quickSaveDateBtn = document.getElementById('quickSaveDateBtn');
  const saveTheDateBtn = document.getElementById('saveTheDateBtn');
  const scrollContent = document.getElementById('scrollContent');

  let isAudioPlaying = false;
  let isCoverOpened = false;

  // =========================================================
  // 1. GATEFOLD COVER OPENING ANIMATION
  // =========================================================
  function openInvitation() {
    if (isCoverOpened) return;
    isCoverOpened = true;

    // Open gatefold doors
    envelopeCover.classList.add('opened');

    // Part silk curtains
    if (silkCurtains) {
      silkCurtains.classList.add('parted');
    }

    // Play wedding melody
    playAudio();

    // Welcome confetti burst
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c5a059', '#e6be67', '#5f755a', '#ffffff']
      });
    }

    // Remove curtains from DOM after transition completes to save GPU
    setTimeout(() => {
      if (silkCurtains) silkCurtains.style.display = 'none';
    }, 2200);
  }

  openSealBtn.addEventListener('click', openInvitation);
  openSealBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    openInvitation();
  }, { passive: false });

  // Check URL parameters or hash for automated previews / rendering
  const urlParams = new URLSearchParams(window.location.search);
  const hash = window.location.hash;
  if (urlParams.get('opened') === 'true' || hash.includes('opened') || hash.includes('open')) {
    envelopeCover.classList.add('opened');
    if (silkCurtains) silkCurtains.classList.add('parted');
    isCoverOpened = true;
  }
  if (urlParams.get('revealed') === 'true' || hash.includes('revealed')) {
    if (canvas) {
      canvas.style.display = 'none';
      if (successMsg) successMsg.classList.add('show');
    }
  }
  const scrollTo = urlParams.get('scroll');
  if (scrollTo && scrollContent) {
    setTimeout(() => {
      const targetEl = document.getElementById(scrollTo) || document.querySelector(`.section-${scrollTo}`);
      if (targetEl) {
        targetEl.scrollIntoView();
      }
    }, 200);
  }

  // =========================================================
  // 2. AUDIO PLAYBACK CONTROLS
  // =========================================================
  function playAudio() {
    if (!weddingAudio) return;
    weddingAudio.play().then(() => {
      isAudioPlaying = true;
      floatingMusicBtn.classList.add('playing');
      if (desktopMusicText) desktopMusicText.textContent = 'Pause Music';
    }).catch(err => {
      console.log('Audio autoplay prevented:', err);
    });
  }

  function pauseAudio() {
    if (!weddingAudio) return;
    weddingAudio.pause();
    isAudioPlaying = false;
    floatingMusicBtn.classList.remove('playing');
    if (desktopMusicText) desktopMusicText.textContent = 'Play Music';
  }

  function toggleAudio() {
    if (isAudioPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  }

  floatingMusicBtn.addEventListener('click', toggleAudio);
  if (desktopMuteBtn) desktopMuteBtn.addEventListener('click', toggleAudio);

  // =========================================================
  // 3. INTERACTIVE SCRATCH TO REVEAL CARD
  // =========================================================
  const canvas = document.getElementById('scratchCanvas');
  const revealedCard = document.getElementById('revealedDateCard');
  const successMsg = document.getElementById('scratchSuccessMsg');

  if (canvas) {
    const ctx = canvas.getContext('2d');
    let isDrawing = false;
    let scratchedPixels = 0;
    let totalHeartPixels = 0;
    let isFullyRevealed = false;

    // Draw the luxury textured heart onto the canvas
    function initHeartCanvas() {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Define Heart Path
      ctx.save();
      ctx.beginPath();
      const topCurveHeight = height * 0.3;
      ctx.moveTo(width / 2, height * 0.22);
      // Top left curve
      ctx.bezierCurveTo(width / 2, height * 0.05, width * 0.05, height * 0.05, width * 0.05, height * 0.4);
      // Bottom left to tip
      ctx.bezierCurveTo(width * 0.05, height * 0.65, width * 0.3, height * 0.82, width / 2, height * 0.95);
      // Bottom right to tip
      ctx.bezierCurveTo(width * 0.7, height * 0.82, width * 0.95, height * 0.65, width * 0.95, height * 0.4);
      // Top right curve
      ctx.bezierCurveTo(width * 0.95, height * 0.05, width / 2, height * 0.05, width / 2, height * 0.22);
      ctx.closePath();

      // Clip inside the heart
      ctx.clip();

      // Draw rich olive green luxury gradient
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#758d6e');
      grad.addColorStop(0.5, '#5d7557');
      grad.addColorStop(1, '#465a41');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Add golden glitter shimmer speckles
      for (let i = 0; i < 400; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const r = Math.random() * 2;
        const alpha = Math.random() * 0.7 + 0.3;
        ctx.fillStyle = (i % 2 === 0) ? `rgba(230, 190, 103, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Add heart watermark label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = 'bold 15px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✨ SCRATCH HERE ✨', width / 2, height * 0.48);

      ctx.font = '12px Montserrat, sans-serif';
      ctx.fillStyle = 'rgba(247, 238, 219, 0.9)';
      ctx.fillText('To Unveil The Date', width / 2, height * 0.56);

      ctx.restore();

      // Count initial opaque pixels to track percentage
      const imgData = ctx.getImageData(0, 0, width, height);
      for (let i = 3; i < imgData.data.length; i += 4) {
        if (imgData.data[i] > 128) {
          totalHeartPixels++;
        }
      }
    }

    initHeartCanvas();

    // Scratching logic with pointer events
    function getPointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    function scratch(x, y) {
      if (isFullyRevealed) return;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();

      // Check scratched percentage every few moves
      scratchedPixels++;
      if (scratchedPixels % 12 === 0) {
        checkRevealPercent();
      }
    }

    function checkRevealPercent() {
      if (isFullyRevealed) return;
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let remaining = 0;
      for (let i = 3; i < imgData.data.length; i += 16) { // Sample every 4th pixel
        if (imgData.data[i] > 64) {
          remaining++;
        }
      }

      const totalSampled = totalHeartPixels / 4;
      const percentRevealed = 100 - (remaining / totalSampled) * 100;

      if (percentRevealed > 38) {
        isFullyRevealed = true;
        // Fade out canvas smoothly
        canvas.style.transition = 'opacity 0.6s ease';
        canvas.style.opacity = '0';
        setTimeout(() => {
          canvas.style.display = 'none';
        }, 600);

        if (successMsg) successMsg.classList.add('show');

        // Confetti celebration!
        if (typeof confetti === 'function') {
          confetti({
            particleCount: 100,
            spread: 90,
            origin: { y: 0.5 },
            colors: ['#c5a059', '#e6be67', '#5f755a', '#ffffff', '#ff7b72']
          });
        }
      }
    }

    canvas.addEventListener('pointerdown', (e) => {
      isDrawing = true;
      const pos = getPointerPos(e);
      scratch(pos.x, pos.y);
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDrawing) return;
      const pos = getPointerPos(e);
      scratch(pos.x, pos.y);
    });

    window.addEventListener('pointerup', () => {
      isDrawing = false;
    });
  }

  // =========================================================
  // 4. "SAVE THE DATE" (GOOGLE CALENDAR & ICAL DOWNLOAD)
  // =========================================================
  function handleSaveDate() {
    const title = "Wedding Ceremony: Ch. Purushottam (Munna) & Shreya Singh";
    const location = "Varalakshmi Nivas, KVR Estates, Gollalapeta, Vizianagaram, Andhra Pradesh";
    const details = "We cordially invite you to celebrate the holy wedding ceremony of Ch. Purushottam (Munna) & Shreya Singh on December 11, 2026. Welcome of Barat: 7:30 PM IST.";
    const startDate = "20261211T140000Z"; // 7:30 PM IST = 14:00 UTC
    const endDate = "20261211T183000Z";   // 12:00 AM IST = 18:30 UTC

    // 1. Google Calendar URL
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    window.open(googleCalUrl, '_blank');

    // 2. Also trigger .ics file download
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Munna & Shreya Wedding//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `SUMMARY:${title}`,
      `LOCATION:${location}`,
      `DESCRIPTION:${details}`,
      `DTSTART:${startDate}`,
      `DTEND:${endDate}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Wedding_Munna_and_Shreya.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Confetti burst
    if (typeof confetti === 'function') {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    }
  }

  if (saveTheDateBtn) saveTheDateBtn.addEventListener('click', handleSaveDate);
  if (quickSaveDateBtn) quickSaveDateBtn.addEventListener('click', handleSaveDate);

  // =========================================================
  // 5. LIVE COUNTDOWN TIMER TO DECEMBER 11, 2026 (Optional)
  // =========================================================
  const elCdDays = document.getElementById('cdDays');
  if (elCdDays) {
    const targetDate = new Date('2026-12-11T19:30:00+05:30').getTime();

    function updateCountdown() {
      const now = new Date().getTime();
      const distance = targetDate - now;

      const pad = (n) => String(n).padStart(2, '0');
      const elDays = document.getElementById('cdDays');
      const elHours = document.getElementById('cdHours');
      const elMinutes = document.getElementById('cdMinutes');
      const elSeconds = document.getElementById('cdSeconds');

      if (distance <= 0) {
        if (elDays) elDays.textContent = '00';
        if (elHours) elHours.textContent = '00';
        if (elMinutes) elMinutes.textContent = '00';
        if (elSeconds) elSeconds.textContent = '00';
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (elDays) elDays.textContent = pad(days);
      if (elHours) elHours.textContent = pad(hours);
      if (elMinutes) elMinutes.textContent = pad(minutes);
      if (elSeconds) elSeconds.textContent = pad(seconds);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // =========================================================
  // 6. PHOTO GALLERY CAROUSEL
  // =========================================================
  const carouselTrack = document.getElementById('carouselTrack');
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dots .dot');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  let currentSlide = 0;
  const totalSlides = slides.length;
  let autoAdvanceTimer = null;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;

    if (carouselTrack) {
      carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlide);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentSlide + 1);
      resetAutoAdvance();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentSlide - 1);
      resetAutoAdvance();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.index, 10);
      goToSlide(idx);
      resetAutoAdvance();
    });
  });

  function startAutoAdvance() {
    autoAdvanceTimer = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 4500);
  }

  function resetAutoAdvance() {
    if (autoAdvanceTimer) clearInterval(autoAdvanceTimer);
    startAutoAdvance();
  }

  startAutoAdvance();

  // =========================================================
  // 7. RSVP FORM SUBMISSION & WHATSAPP GENERATOR
  // =========================================================
  const rsvpForm = document.getElementById('weddingRsvpForm');
  const rsvpModal = document.getElementById('rsvpSuccessModal');
  const rsvpModalMsg = document.getElementById('rsvpModalMsg');
  const sendWhatsAppRsvpBtn = document.getElementById('sendWhatsAppRsvpBtn');
  const closeRsvpModalBtn = document.getElementById('closeRsvpModalBtn');

  let latestRsvpData = null;

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('guestName').value.trim();
      const phone = document.getElementById('guestPhone').value.trim();
      const attending = document.getElementById('rsvpAttending').value;
      const count = document.getElementById('guestCount').value;
      const wishes = document.getElementById('guestWishes').value.trim();

      latestRsvpData = { name, phone, attending, count, wishes };

      // Update modal text
      if (rsvpModalMsg) {
        rsvpModalMsg.innerHTML = `Dearest <strong>${name}</strong>,<br>Your RSVP (${attending}) has been recorded. We look forward to seeing you at Varalakshmi Nivas!`;
      }

      // Show confirmation modal
      if (rsvpModal) rsvpModal.classList.add('show');

      // Celebration confetti
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    });
  }

  if (sendWhatsAppRsvpBtn) {
    sendWhatsAppRsvpBtn.addEventListener('click', () => {
      if (!latestRsvpData) return;
      const { name, attending, count, wishes } = latestRsvpData;
      let text = `*RSVP for Munna & Shreya's Wedding* 💍✨\n`;
      text += `*Guest Name:* ${name}\n`;
      text += `*Status:* ${attending}\n`;
      text += `*Attending Count:* ${count}\n`;
      if (wishes) text += `*Warm Wishes:* ${wishes}\n`;
      text += `\n_Looking forward to celebrating on December 11, 2026 at Varalakshmi Nivas, Vizianagaram!_`;

      const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
    });
  }

  if (closeRsvpModalBtn) {
    closeRsvpModalBtn.addEventListener('click', () => {
      if (rsvpModal) rsvpModal.classList.remove('show');
    });
  }

  // =========================================================
  // 8. QUICK NAVIGATION & ACTION BUTTONS
  // =========================================================
  if (quickRsvpBtn) {
    quickRsvpBtn.addEventListener('click', () => {
      const rsvpSec = document.getElementById('rsvpSection');
      if (rsvpSec) rsvpSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (quickVenueBtn) {
    quickVenueBtn.addEventListener('click', () => {
      const venueSec = document.querySelector('.section-venue');
      if (venueSec) venueSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function shareInvitationOnWhatsApp() {
    const text = `💍 *Wedding Invitation: Ch. Purushottam (Munna) & Shreya Singh* 💍\n\n` +
      `We cordially invite you to celebrate our wedding celebrations:\n\n` +
      `🌸 *Wedding Muhurtham:* Friday, Dec 11, 2026 at 7:30 PM\n` +
      `📍 *Venue:* Varalakshmi Nivas, Gollalapeta, Vizianagaram\n\n` +
      `🥂 *Wedding Reception:* Sunday, Dec 13, 2026 at 12:00 PM\n` +
      `📍 *Venue:* Chemist Conventions, K.L.Puram, Vizianagaram\n\n` +
      `Please tap the link below to open our interactive wedding invitation card, listen to our wedding song & view the dress code:\n` +
      `${window.location.href}`;

    const waShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waShareUrl, '_blank');
  }

  if (whatsappShareBtn) whatsappShareBtn.addEventListener('click', shareInvitationOnWhatsApp);
  if (quickShareBtn) quickShareBtn.addEventListener('click', shareInvitationOnWhatsApp);

  // =========================================================
  // 9. DESKTOP VIEW TOGGLE (Phone Frame vs Full Screen)
  // =========================================================
  if (viewToggleBtn) {
    viewToggleBtn.addEventListener('click', () => {
      const isMobileFrame = document.body.classList.contains('mobile-frame-mode');
      if (isMobileFrame) {
        document.body.classList.remove('mobile-frame-mode');
        document.body.classList.add('fullscreen-mode');
        viewToggleText.textContent = 'Phone Mockup Mode';
      } else {
        document.body.classList.remove('fullscreen-mode');
        document.body.classList.add('mobile-frame-mode');
        viewToggleText.textContent = 'Full Screen Mode';
      }
    });
  }

  // =========================================================
  // 10. VIDEO MODAL PLAYER CONTROLS
  // =========================================================
  const videoModal = document.getElementById('videoModal');
  const directVideoBtn = document.getElementById('directVideoBtn');
  const floatingVideoBtn = document.getElementById('floatingVideoBtn');
  const closeVideoModalBtn = document.getElementById('closeVideoModalBtn');
  const weddingVideoPlayer = document.getElementById('weddingVideoPlayer');

  function openVideoModal(e) {
    if (e) e.stopPropagation();
    if (weddingAudio && !weddingAudio.paused) {
      weddingAudio.pause();
    }
    if (videoModal) {
      videoModal.classList.add('show');
      if (weddingVideoPlayer) weddingVideoPlayer.play().catch(() => {});
    }
  }

  function closeVideoModal() {
    if (videoModal) videoModal.classList.remove('show');
    if (weddingVideoPlayer) {
      weddingVideoPlayer.pause();
      weddingVideoPlayer.currentTime = 0;
    }
  }

  if (directVideoBtn) directVideoBtn.addEventListener('click', openVideoModal);
  if (floatingVideoBtn) floatingVideoBtn.addEventListener('click', openVideoModal);
  if (closeVideoModalBtn) closeVideoModalBtn.addEventListener('click', closeVideoModal);
  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  // =========================================================
  // 11. COLOUR STORY LIGHTBOX MODAL (FROM PDF)
  // =========================================================
  const colourStoryData = {
    mehendi: {
      title: 'Mehendi • The Colour Story',
      desc: 'Theme: Botanical • Fresh • Festive • Playful. Please keep guest looks within the soft green palette.',
      img: 'assets/event_mehendi.jpg'
    },
    haldi: {
      title: 'Haldi • The Colour Story',
      desc: 'Theme: Bright • Joyful • Fresh • Festive. Celebrate in sunny yellows, peach & soft orange.',
      img: 'assets/event_haldi.jpg'
    },
    sangeet: {
      title: 'Sangeet & Engagement • The Colour Story',
      desc: 'Theme: Moonlit • Regal • Festive • Dreamy. Glitzy crystal shimmer & royal blue hues.',
      img: 'assets/event_sangeet.jpg'
    }
  };

  const colourStoryModal = document.getElementById('colourStoryModal');
  const colourStoryModalImg = document.getElementById('colourStoryModalImg');
  const colourStoryModalTitle = document.getElementById('colourStoryModalTitle');
  const colourStoryModalDesc = document.getElementById('colourStoryModalDesc');

  window.openColourStory = function(eventKey) {
    const data = colourStoryData[eventKey];
    if (!data || !colourStoryModal) return;
    if (colourStoryModalImg) colourStoryModalImg.src = data.img;
    if (colourStoryModalTitle) colourStoryModalTitle.textContent = data.title;
    if (colourStoryModalDesc) colourStoryModalDesc.textContent = data.desc;
    colourStoryModal.classList.add('open');
  };

  window.closeColourStory = function(e) {
    if (e && e.target && e.target !== colourStoryModal && !e.target.classList.contains('colour-story-close')) return;
    if (colourStoryModal) colourStoryModal.classList.remove('open');
  };
});
