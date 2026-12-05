// Display credits per source (Plan Day 27): the work's reader-facing title, its author, and its translator.
// The provenance record stays in docs/Corpus-Policy.md section 2 and the `sources` table; this only changes
// how the credit line reads under a passage. Every shown passage still carries its translator (CLAUDE.md
// rule 6); works written in English say so instead.

// One line per source: the title readers see, and the credit line under it (author, then translator).
const CREDITS: Record<string, { title: string; by: string }> = {
  "american-indian-stories-zitkala": { title: "American Indian Stories", by: "Zitkala-Ša · written in English" },
  "aristotle-ethics": { title: "Nicomachean Ethics", by: "Aristotle · translated by D. P. Chase, 1847" },
  "as-a-man-thinketh-allen": { title: "As a Man Thinketh", by: "James Allen · written in English" },
  "augustine-confessions-pusey": { title: "Confessions", by: "Augustine of Hippo · translated by Edward Pusey, 1838" },
  "bible-web": { title: "The Bible", by: "World English Bible, a public-domain translation" },
  "chuang-tzu-giles": { title: "Chuang Tzu", by: "Zhuangzi · translated by Herbert Giles, 1889" },
  "eckhart-sermons-field": { title: "Sermons", by: "Meister Eckhart · translated by Claud Field, 1909" },
  "emerson-essays": { title: "Essays", by: "Ralph Waldo Emerson · written in English" },
  "epictetus-discourses-long": { title: "Discourses and Enchiridion", by: "Epictetus · translated by George Long, 1877" },
  "epictetus-enchiridion": { title: "Enchiridion", by: "Epictetus · translated by T. W. Higginson, 1865" },
  "gibran-forerunner": { title: "The Forerunner", by: "Kahlil Gibran · written in English" },
  "gibran-madman": { title: "The Madman", by: "Kahlil Gibran · written in English" },
  "gibran-sand-and-foam": { title: "Sand and Foam", by: "Kahlil Gibran · written in English" },
  "gita-arnold-song-celestial": { title: "Bhagavad Gita (The Song Celestial)", by: "From the Mahabharata · translated by Edwin Arnold, 1885" },
  "imitation-of-christ-benham": { title: "The Imitation of Christ", by: "Thomas à Kempis · translated by William Benham, 1874" },
  "japji-macauliffe": { title: "Japji Sahib", by: "Guru Nanak · translated by M. A. Macauliffe, 1900" },
  "light-of-asia-arnold": { title: "The Light of Asia", by: "Edwin Arnold · written in English" },
  "meditations-long": { title: "Meditations", by: "Marcus Aurelius · translated by George Long, 1862" },
  "pirkei-avot": { title: "Pirkei Avot (Ethics of the Fathers)", by: "The Mishnah · translated by Joshua Kulp, Mishnah Yomit, CC-BY" },
  "plato-apology-jowett": { title: "Apology", by: "Plato · translated by Benjamin Jowett" },
  "plato-phaedo-jowett": { title: "Phaedo", by: "Plato · translated by Benjamin Jowett" },
  "prophet-gibran": { title: "The Prophet", by: "Kahlil Gibran · written in English" },
  "rumi-masnavi-whinfield": { title: "Masnavi (abridged)", by: "Rumi · translated by E. H. Whinfield, 1887" },
  "schopenhauer-counsels-maxims": { title: "Counsels and Maxims", by: "Arthur Schopenhauer · translated by T. Bailey Saunders, 1890" },
  "schopenhauer-wisdom-of-life": { title: "The Wisdom of Life", by: "Arthur Schopenhauer · translated by T. Bailey Saunders, 1890" },
  "seneca-letters-gummere": { title: "Moral Letters to Lucilius", by: "Seneca · translated by Richard Gummere, 1917–25" },
  "soul-of-the-indian-eastman": { title: "The Soul of the Indian", by: "Charles Eastman (Ohiyesa) · written in English" },
  "suttacentral-sujato": { title: "Dhammapada and the Nikayas", by: "The Pali Canon · translated by Bhikkhu Sujato, 2018" },
  "tagore-gitanjali": { title: "Gitanjali", by: "Rabindranath Tagore · his own English translation, 1912" },
  "tagore-sadhana": { title: "Sādhanā", by: "Rabindranath Tagore · written in English" },
  "tagore-stray-birds": { title: "Stray Birds", by: "Rabindranath Tagore · his own English translation, 1916" },
  "tao-te-ching-legge": { title: "Tao Te Ching", by: "Laozi · translated by James Legge, 1891" },
  "teresa-interior-castle": { title: "Interior Castle", by: "Teresa of Ávila · translated by Benedictines of Stanbrook, 1921" },
  "upanishads-paramananda": { title: "Upanishads", by: "Translated by Swami Paramananda, 1919" },
  "vivekananda": { title: "Complete Works", by: "Swami Vivekananda · written in English" },
  "walden-thoreau": { title: "Walden and Civil Disobedience", by: "Henry David Thoreau · written in English" },
};

/** Title and credit line for a source; falls back to the stored work and translator. */
export function creditFor(sourceId: string, work: string, translator: string): { work: string; by: string } {
  return CREDITS[sourceId] ? { work: CREDITS[sourceId].title, by: CREDITS[sourceId].by } : { work, by: translator };
}
