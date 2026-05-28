// Splits HTML content into paragraph-aware segments for ad injection
// Returns [beforeFirst, afterFirst, middle, beforeConclusion, remainder]

export function splitContentForAds(html: string): {
  beforeFirstParagraph: string;
  afterFirstParagraph: string;
  beforeMiddle: string;
  afterMiddle: string;
  beforeConclusion: string;
  conclusion: string;
} {
  // Split on closing paragraph/heading tags to find logical break points
  const splits = html.split(/(?<=<\/p>|<\/h[23456]>)/);

  if (splits.length < 4) {
    return {
      beforeFirstParagraph: '',
      afterFirstParagraph: html,
      beforeMiddle: '',
      afterMiddle: '',
      beforeConclusion: '',
      conclusion: '',
    };
  }

  const total = splits.length;
  const firstBreak = 1;
  const midBreak = Math.floor(total / 2);
  const conclusionBreak = total - Math.ceil(total * 0.2);

  return {
    beforeFirstParagraph: '',
    afterFirstParagraph: splits.slice(0, firstBreak).join(''),
    beforeMiddle: splits.slice(firstBreak, midBreak).join(''),
    afterMiddle: '',
    beforeConclusion: splits.slice(midBreak, conclusionBreak).join(''),
    conclusion: splits.slice(conclusionBreak).join(''),
  };
}
