window.CorbiDeck.registerSlide(
  window.CorbiDeck.renderStorySlide({
    eyebrow: 'Backup · Results · 3 of 3 · Prompt only',
    title: 'Gingerbread Village: a sentence to a night scene with Santa',
    messages: [
      {
        step: 0,
        text: "can you make me a gingerbread village in a clearing in the middle of a forest. Put gingerbread people in the houses. Make sure there isn't just houses, add some other kinds of buildings too. Make sure the streets are well populated",
      },
      { step: 1, text: 'i need a night view' },
      { step: 2, text: 'i need santa on a sleigh with rudolph flying in the sky with gifts' },
      { step: 3, text: 'can you animate the scene? i need a 10 sec video shot' },
    ],
    steps: [
      [{ src: 'results/gingerbread/step1.jpg', caption: 'First saved model. Blender crashed on the first attempt, so it was retried.' }],
      [{ src: 'results/gingerbread/step2.jpg', caption: 'Night lighting, lit windows, snow and stars.' }],
      [{ src: 'results/gingerbread/step3.jpg', caption: 'Santa, sleigh and reindeer over the rooftops.' }],
      [{ src: 'results/gingerbread/step4.jpg', caption: 'One frame (frame 180 of 240) from the animated shot.' }],
    ],
  })
);
