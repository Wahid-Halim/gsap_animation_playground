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

// gsap.to(".card", {
//   opacity: 1,
//   onComplete: () => {
//     gsap.to(".card", {
//       x: 150,
//       duration: 1,
//       onComplete: () => {
//         gsap.to(".card", {
//           y: 100,
//           duration: 1,
//           ease: "elastic",
//           onComplete: () => {
//             gsap.to(".card", {
//               y: -140,
//               x: 100,
//               repeat: -1,
//               yoyo: true,
//             });
//           },
//         });
//       },
//     });
//   },
// });
