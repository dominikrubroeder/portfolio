import type { IntroductionParagraph } from './introduction-content';

/** The "About me" copy of the home page: one bullet list. */
export const getAboutMe = (): IntroductionParagraph[] => [
  {
    list: [
      'In 2016, I started my design training at a small, local digital agency, Loy GmbH.',
      'In 2019, I studied Media Design at IU International University in Munich.',
      'Then, in 2021, I joined mediawave commerce GmbH to deepen my existing design and engineering knowledge, with a focus on user experience – following my study major.',
      'In my spare time, I like to hike, do sports, and spend time with my family.'
    ]
  }
];
