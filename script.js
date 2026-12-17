const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  const setMenuOpen = (isOpen) => {
    navigation.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  };

  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) setMenuOpen(false);
  });
}

const heroVideo = document.querySelector(".hero-video");
const reduceMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heroVideo) {
  const syncHeroMotion = () => {
    if (reduceMotionPreference.matches) {
      heroVideo.pause();
      return;
    }

    heroVideo.play().catch(() => {});
  };

  syncHeroMotion();
  reduceMotionPreference.addEventListener?.("change", syncHeroMotion);
}

const processSection = document.querySelector(".engineering-process");

if (processSection && "IntersectionObserver" in window) {
  const processTarget = processSection.querySelector(".engineering-process-steps") || processSection;

  if (!reduceMotionPreference.matches) {
    processSection.classList.add("is-waiting");
  }

  const processObserver = new IntersectionObserver(
    ([entry]) => {
      if (reduceMotionPreference.matches) {
        processSection.classList.remove("is-waiting", "is-animated");
        return;
      }

      if (entry.isIntersecting) {
        processSection.classList.remove("is-waiting");
        processSection.classList.add("is-animated");
        processObserver.unobserve(processTarget);
      }
    },
    { threshold: 0.2, rootMargin: "0px 0px -15% 0px" },
  );

  const startProcessObservation = () => {
    processObserver.observe(processTarget);
  };

  if (window.scrollY > 0) {
    startProcessObservation();
  } else {
    window.addEventListener("scroll", startProcessObservation, { once: true, passive: true });
  }

  reduceMotionPreference.addEventListener?.("change", () => {
    if (reduceMotionPreference.matches) {
      processSection.classList.remove("is-waiting", "is-animated");
    }
  });
}

const solutionsSection = document.querySelector(".solutions");

if (solutionsSection) {
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const seg = (p, start, end) => easeOutCubic(clamp01((p - start) / (end - start)));
  let rafId = null;

  const resetSolutionsScroll = () => {
    solutionsSection.classList.remove("is-scroll-driven");
    ["--sol-white", "--sol-lead", "--sol-card-1", "--sol-card-2", "--sol-card-3", "--sol-partner"].forEach((prop) => {
      solutionsSection.style.removeProperty(prop);
    });
  };

  const updateSolutionsScroll = () => {
    rafId = null;
    if (reduceMotionPreference.matches) {
      resetSolutionsScroll();
      return;
    }

    solutionsSection.classList.add("is-scroll-driven");
    const rect = solutionsSection.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const sectionDocTop = rect.top + window.scrollY;
    const startTop = Math.min(vh * 0.98, sectionDocTop);
    const endTop = Math.max(24, vh * 0.04);
    const travel = Math.max(180, startTop - endTop);
    const p = clamp01((startTop - rect.top) / travel);

    solutionsSection.style.setProperty("--sol-white", seg(p, 0.0, 0.42).toFixed(4));
    solutionsSection.style.setProperty("--sol-lead", seg(p, 0.16, 0.48).toFixed(4));
    solutionsSection.style.setProperty("--sol-card-1", seg(p, 0.34, 0.62).toFixed(4));
    solutionsSection.style.setProperty("--sol-card-2", seg(p, 0.43, 0.71).toFixed(4));
    solutionsSection.style.setProperty("--sol-card-3", seg(p, 0.52, 0.80).toFixed(4));
    solutionsSection.style.setProperty("--sol-partner", seg(p, 0.72, 0.96).toFixed(4));
  };

  const scheduleSolutionsScroll = () => {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(updateSolutionsScroll);
  };

  updateSolutionsScroll();
  window.addEventListener("scroll", scheduleSolutionsScroll, { passive: true });
  window.addEventListener("resize", scheduleSolutionsScroll, { passive: true });
  reduceMotionPreference.addEventListener?.("change", scheduleSolutionsScroll);
}

const advantageSection = document.querySelector(".advantage");

if (advantageSection) {
  let advRafId = null;

  const resetAdvantagePan = () => {
    advantageSection.classList.remove("is-scroll-pan");
    advantageSection.style.removeProperty("--adv-pan-x");
    advantageSection.style.removeProperty("--adv-pan-y");
  };

  const updateAdvantagePan = () => {
    advRafId = null;
    if (reduceMotionPreference.matches) {
      resetAdvantagePan();
      return;
    }

    const rect = advantageSection.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const totalTravel = vh + rect.height;
    const rawProgress = totalTravel > 0 ? (vh - rect.top) / totalTravel : 0.5;
    const progress = Math.max(0, Math.min(1, rawProgress));
    const centered = (progress - 0.5) * 2; // -1 entering bottom -> 0 centered -> +1 exiting top

    const isCompact = window.innerWidth <= 960;
    const panX = (-centered * (isCompact ? 4.0 : 6.0)).toFixed(3);
    const panY = (centered * (isCompact ? 3.0 : 4.5)).toFixed(3);

    advantageSection.classList.add("is-scroll-pan");
    advantageSection.style.setProperty("--adv-pan-x", `${panX}%`);
    advantageSection.style.setProperty("--adv-pan-y", `${panY}%`);
  };

  const scheduleAdvantagePan = () => {
    if (advRafId !== null) return;
    advRafId = window.requestAnimationFrame(updateAdvantagePan);
  };

  updateAdvantagePan();
  window.addEventListener("scroll", scheduleAdvantagePan, { passive: true });
  window.addEventListener("resize", scheduleAdvantagePan, { passive: true });
  reduceMotionPreference.addEventListener?.("change", scheduleAdvantagePan);
}

const heroScrollCue = document.querySelector(".hero-scroll-cue");

if (heroScrollCue) {
  const syncScrollCueVisibility = () => {
    heroScrollCue.classList.toggle("is-hidden", window.scrollY > 60);
  };

  heroScrollCue.addEventListener("click", (event) => {
    const target = document.querySelector(heroScrollCue.getAttribute("href") || "");
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: reduceMotionPreference.matches ? "auto" : "smooth",
      block: "start",
    });
  });

  syncScrollCueVisibility();
  window.addEventListener("scroll", syncScrollCueVisibility, { passive: true });
}

// Keep legacy About links aligned with the standalone About Us page.
document.querySelectorAll('a[href="index.html#about"], a[href="#about"]').forEach((link) => {
  link.setAttribute("href", "about.html");
});

document.querySelectorAll(".platform-video-frame[data-video-src]").forEach((frame) => {
  const poster = frame.querySelector(".platform-video-poster");
  if (!poster) return;

  poster.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = frame.dataset.videoSrc;
    iframe.title = frame.dataset.videoTitle || "Explainer Video";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    frame.replaceChildren(iframe);
  });
});

const initTestimonialCarousels = () => {
  document.querySelectorAll(".testimonial-carousel").forEach((carousel) => {
    if (carousel.dataset.carouselInit === "true") return;
    carousel.dataset.carouselInit = "true";

    const viewport = carousel.querySelector(".testimonial-viewport");
    const track = carousel.querySelector(".testimonial-track");
    const pagination = carousel.querySelector(".testimonial-pagination");
    const slides = Array.from(carousel.querySelectorAll(".testimonial-slide"));
    const dots = Array.from(carousel.querySelectorAll(".testimonial-dot"));
    if (!track || slides.length <= 1) return;

    let currentIndex = 0;
    let timerId = null;
    let isPaused = false;
    let touchStartX = null;

    const goTo = (index) => {
      currentIndex = (index + slides.length) % slides.length;
      track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

      slides.forEach((slide, i) => {
        slide.setAttribute("aria-hidden", String(i !== currentIndex));
      });

      dots.forEach((dot, i) => {
        const active = i === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    };

    const stopAuto = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    const startAuto = () => {
      stopAuto();
      if (isPaused || document.hidden) return;
      timerId = window.setInterval(() => {
        goTo(currentIndex + 1);
      }, 4000);
    };

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        goTo(index);
        startAuto();
      });
    });

    const pauseTargets = [viewport, pagination].filter(Boolean);
    pauseTargets.forEach((target) => {
      target.addEventListener("mouseenter", () => {
        isPaused = true;
        stopAuto();
      });

      target.addEventListener("mouseleave", () => {
        isPaused = false;
        startAuto();
      });
    });

    carousel.addEventListener("focusin", () => {
      isPaused = true;
      stopAuto();
    });

    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        isPaused = false;
        startAuto();
      }
    });

    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        goTo(currentIndex + 1);
        startAuto();
      } else if (event.key === "ArrowLeft") {
        goTo(currentIndex - 1);
        startAuto();
      }
    });

    carousel.addEventListener("touchstart", (event) => {
      touchStartX = event.touches[0]?.clientX ?? null;
    }, { passive: true });

    carousel.addEventListener("touchend", (event) => {
      if (touchStartX === null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartX;
      const delta = endX - touchStartX;
      touchStartX = null;
      if (Math.abs(delta) > 40) {
        goTo(delta < 0 ? currentIndex + 1 : currentIndex - 1);
        startAuto();
      }
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAuto();
      } else {
        startAuto();
      }
    });

    goTo(0);
    startAuto();
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTestimonialCarousels);
} else {
  initTestimonialCarousels();
}

