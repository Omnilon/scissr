export const motionTokens = {
  duration: {
    fast: 0.18,
    base: 0.32,
    slow: 0.6
  },
  ease: {
    standard: [0.22, 0.8, 0.2, 1],
    inOut: [0.45, 0, 0.2, 1]
  },
  spring: {
    gentle: {
      type: 'spring',
      stiffness: 140,
      damping: 20,
      mass: 0.9
    },
    crisp: {
      type: 'spring',
      stiffness: 220,
      damping: 26,
      mass: 0.8
    }
  }
};
