/*
 * Happy New Year 2027 — message configuration
 * -------------------------------------------
 * Everyone gets the same warm message. Only the name in the link changes.
 * No build step needed: just save the file and refresh the page.
 *
 * EXAMPLES
 *   ?mama        ->  Happy New Year, Mama!
 *   ?ate-anna    ->  Happy New Year, Ate Anna!
 *   ?tito+boy    ->  Happy New Year, Tito Boy!
 *   ?kuya%20mark ->  Happy New Year, Kuya Mark!
 *   (no name)    ->  Happy New Year!
 *
 * Hyphens, underscores, and plus signs in the link become spaces,
 * and the name is shown in Title Case.
 *
 * FIELDS
 *   badge            Short festive label above the heading.
 *   greetingNoName   Heading when the link has no name.
 *   paragraphs       The universal message, 2–3 paragraphs.
 */
window.NEW_YEAR_CONFIG = {
  badge: "Wishing you a bright year ahead",
  greetingNoName: "Happy New Year!",
  paragraphs: [
    "Thank you for being part of this past year. Your kindness, time, and support meant more than words usually say, and I'm truly grateful for you.",
    "As 2027 begins, I hope it brings you good health, peace of mind, and plenty of reasons to smile. May the things you've been working toward and hoping for come together in good ways.",
    "Here's to a fresh start and a bright year ahead. Happy New Year!"
  ]

  // OPTIONAL: give one person a custom message later.
  // Uncomment the block below, and add a comma after the closing ] above.
  // The key is the name from the link, in lowercase. Any field you leave out
  // keeps the universal text.
  //
  // ,
  // overrides: {
  //   "ate-anna": {
  //     name: "Ate Anna",
  //     greeting: "Happy New Year, Ate Anna!",
  //     badge: "Cheers to new beginnings",
  //     paragraphs: [
  //       "A custom message just for you."
  //     ]
  //   }
  // }
};
