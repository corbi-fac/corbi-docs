window.CorbiDeck.registerSlide(
  window.CorbiDeck.renderStorySlide({
    eyebrow: 'Backup · Results · 2 of 3 · Image brief',
    title: 'Glass tower from a reference image: massing approved before detail',
    messages: [
      {
        step: 0,
        text: 'Using the reference image, create a conceptual 3D model of a modern glass high-rise tower, approximately 18 storeys tall. … Focus on capturing the overall massing, rounded corners, terrace cascade and podium proportions.',
      },
      {
        step: 0,
        text: 'ask questions relevant only for massing first. once the massing gets approved, we talk about detailing and architectural language including materials and façade etc. once the architectural approach is final, then we detail out',
        tag: 'Attached: reference image',
      },
      {
        step: 0,
        corbi: true,
        text: "I've reviewed the reference image. Before I start building, here's my first question.",
      },
      {
        step: 1,
        text: 'few things which are wrong. its a squarish building, not rectangle. the terrace cascade is wrong, check the image again. the building placement is wrong, it should be on the right corner. create a camera in approximately the same location as the reference image',
      },
      {
        step: 2,
        text: 'i think what you should do is follow the same logic but move them to different floors from different sides so the resultant floor plate is not too narrow',
      },
      {
        step: 3,
        text: 'from front and rear it looks good, maybe we can enhance slightly on the other 2 sides as well?',
      },
      { step: 3, text: 'approve' },
      { step: 3, corbi: true, text: 'The massing is approved.' },
      {
        step: 4,
        text: 'all the vegetation that you modelled, maybe get it from polyhaven and also some humans for scale please',
      },
      { step: 4, text: 'give me a day view and a night view please' },
    ],
    steps: [
      [
        { src: 'results/image-brief/step1_reference.jpg', caption: 'The reference image.' },
        { src: 'results/image-brief/step1.jpg', caption: 'First massing, after the questions.' },
      ],
      [{ src: 'results/image-brief/step2.jpg', caption: 'After the corrections.' }],
      [{ src: 'results/image-brief/step3_side.jpg', caption: 'Side view: terraces on different floors on each side.' }],
      [{ src: 'results/image-brief/step4_side.jpg', caption: 'Side view after the change. Massing approved.' }],
      [{ src: 'results/image-brief/step5.jpg', caption: 'Final model, day view. The night view did not finish: Blender stopped responding.' }],
    ],
  })
);
