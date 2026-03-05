gsap.to(".card", {
  opacity: 1,
  onComplete: () => {
    gsap.to(".card", {
      x: -200,

      duration: 1,
      onComplete: () => {
        gsap.to(".card", {
          y: 170,
          duration: 1,
          onComplete: () => {
            gsap.to(".card", {
              y: -100,
              x: 140,
              duration: 0.2,
            });
          },
        });
      },
    });
  },
});
