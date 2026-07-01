document.addEventListener('DOMContentLoaded', () => {
  // 1. PARTICLE CANVAS ANIMATION (DISABLED FOR STATIC HYPER-REALISM)
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    canvas.style.display = 'none';
  }

  // 2. PASSWORD VALIDATION & LETTER REVEAL LOGIC
  const passwordInput = document.getElementById('password-input');
  const passwordBox = document.getElementById('password-box');
  const submitBtn = document.getElementById('submit-btn');
  const errorHint = document.getElementById('error-hint');
  const envelopeScreen = document.getElementById('envelope-screen');
  const letterScreen = document.getElementById('letter-screen');
  const bgMusic = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');
  
  let isUnlocked = false;

  const triggerUnlock = () => {
    if (isUnlocked) return;
    isUnlocked = true;

    // Disable input immediately
    passwordInput.disabled = true;
    submitBtn.disabled = true;
    errorHint.classList.remove('visible');
    passwordBox.style.opacity = '0.5';

    // Step 1: Add unlocked class to run envelope animations (seal fades, flap opens, letter slides up)
    envelopeScreen.classList.add('unlocked');

    // Start audio player with a gentle volume fade-in
    playBackgroundMusic();

    // Step 2: Fade out the entire envelope screen
    setTimeout(() => {
      envelopeScreen.classList.add('fade-out');
    }, 2800);

    // Step 3: Transition displays, show letter screen and fade it in
    setTimeout(() => {
      envelopeScreen.style.display = 'none';
      letterScreen.classList.add('visible');
      
      // Force repaint
      letterScreen.offsetHeight;
      
      letterScreen.classList.add('fade-in');
      
      // Scroll to the top of the letter smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 3800);
  };

  const triggerError = () => {
    // Vibrate the input box
    passwordBox.classList.add('shake');
    errorHint.classList.add('visible');
    
    // Clear shake class after animation completes so it can be re-triggered
    setTimeout(() => {
      passwordBox.classList.remove('shake');
    }, 500);

    // Clear and focus back
    passwordInput.value = '';
    passwordInput.focus();
  };

  const checkPassword = () => {
    const val = passwordInput.value.trim();
    if (val === '98') {
      triggerUnlock();
    } else if (val.length > 0) {
      triggerError();
    }
  };

  // Listen to input changes (trigger immediately when typing "98")
  passwordInput.addEventListener('input', () => {
    if (passwordInput.value.trim() === '98') {
      triggerUnlock();
    }
  });

  // Listen to submit button
  submitBtn.addEventListener('click', checkPassword);

  // Listen to Enter key
  passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      checkPassword();
    }
  });

  // 3. BACKGROUND MUSIC CONTROLLER
  const playBackgroundMusic = () => {
    if (!bgMusic) return;

    // Show music controller button
    musicToggle.classList.add('visible');
    musicToggle.classList.add('playing');
    
    bgMusic.volume = 0;
    
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        // Fade in audio volume slowly
        let vol = 0;
        const fadeIn = setInterval(() => {
          if (vol < 0.4) {
            vol += 0.02;
            bgMusic.volume = vol;
          } else {
            clearInterval(fadeIn);
          }
        }, 100);
      }).catch(error => {
        console.log("Audio autoplay prevented. Interaction will resume playback.", error);
        // Fallback: If autoplay fails, we show music toggle in paused state
        musicToggle.classList.remove('playing');
      });
    }
  };

  musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play();
      musicToggle.classList.add('playing');
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
    }
  });
});
