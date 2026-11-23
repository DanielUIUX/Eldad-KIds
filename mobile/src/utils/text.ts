// Mici ajutoare pentru text.

/**
 * Un text pe o singură linie, cu câte un spațiu „nedespărțitor” în față și în spate.
 * Pe unele telefoane Android textul e desenat puțin mai lat decât a fost măsurat și ultimul
 * cuvânt nu mai încape (dispare). Spațiile îi dau rezerva de care are nevoie și îl țin centrat.
 */
export const roomy = (text: string) => `\u00A0${text}\u00A0`;
