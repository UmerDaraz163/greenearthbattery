import gsap from "gsap"

/**
 * Animation presets using GSAP for common animations
 */

export const gsapAnimations = {
  // Fade in and slide up
  fadeInUp: (element: HTMLElement | HTMLElement[], delay = 0) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay,
        ease: "power3.out",
      }
    )
  },

  // Fade in and slide down
  fadeInDown: (element: HTMLElement | HTMLElement[], delay = 0) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        y: -30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay,
        ease: "power3.out",
      }
    )
  },

  // Fade in and slide left
  fadeInLeft: (element: HTMLElement | HTMLElement[], delay = 0) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        x: -30,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay,
        ease: "power3.out",
      }
    )
  },

  // Fade in and slide right
  fadeInRight: (element: HTMLElement | HTMLElement[], delay = 0) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        x: 30,
      },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay,
        ease: "power3.out",
      }
    )
  },

  // Scale and fade in
  scaleIn: (element: HTMLElement | HTMLElement[], delay = 0) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        scale: 0.9,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        delay,
        ease: "back.out",
      }
    )
  },

  // Rotate and fade in
  rotateIn: (element: HTMLElement | HTMLElement[], delay = 0, rotation = 360) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        rotation: rotation,
      },
      {
        opacity: 1,
        rotation: 0,
        duration: 1,
        delay,
        ease: "back.out",
      }
    )
  },

  // Stagger animation for multiple elements
  staggerIn: (
    elements: HTMLElement[],
    {
      duration = 0.6,
      stagger = 0.1,
      ease = "back.out",
      delay = 0,
    } = {}
  ) => {
    gsap.fromTo(
      elements,
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease,
        delay,
      }
    )
  },

  // Bounce animation
  bounce: (element: HTMLElement | HTMLElement[], delay = 0) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        y: -50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay,
        ease: "bounce.out",
      }
    )
  },

  // Pulse animation (repeating)
  pulse: (element: HTMLElement | HTMLElement[]) => {
    return gsap.to(element, {
      scale: 1.05,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })
  },

  // Float animation (up and down)
  float: (element: HTMLElement | HTMLElement[], duration = 3) => {
    return gsap.to(element, {
      y: -20,
      duration,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })
  },

  // Glow animation
  glow: (element: HTMLElement | HTMLElement[]) => {
    return gsap.to(element, {
      boxShadow: "0 0 20px rgba(34, 197, 94, 0.8)",
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })
  },
}
