/** Reading groups connect related profiles without implying that their
 * performance was measured together. Only the studies make that claim. */
const groups = [
  ['andalusian', 'friesian-horse', 'haflinger', 'american-quarter-horse'],
  ['arabian-horse', 'thoroughbred', 'andalusian', 'american-quarter-horse'],
  ['clydesdale', 'shire-horse', 'percheron', 'haflinger', 'friesian-horse'],
  ['boer-goat', 'kiko', 'jamnapari', 'anglo-nubian'],
  ['angora-goat', 'jamnapari', 'nigerian-dwarf', 'boer-goat'],
  ['saanen', 'french-alpine', 'toggenburg', 'lamancha-goat', 'nigerian-dwarf'],
  [
    'dairy-shorthorn',
    'brown-swiss',
    'jersey-cattle',
    'guernsey-cattle',
    'ayrshire-cattle',
    'holstein-friesian',
  ],
  ['simmental', 'charolais', 'aberdeen-angus', 'hereford-cattle', 'limousin'],
  ['highland-cattle', 'texas-longhorn', 'hereford-cattle', 'aberdeen-angus'],
  ['wagyu', 'belgian-blue', 'limousin', 'aberdeen-angus'],
  ['brahman', 'nellore', 'gir-cattle', 'texas-longhorn'],
  ['berkshire-pig', 'landrace-pig', 'duroc', 'hampshire-pig'],
  ['pietrain', 'large-white', 'landrace-pig', 'duroc'],
  ['gloucestershire-old-spots', 'mangalica', 'tamworth-pig', 'berkshire-pig'],
  ['lincoln-longwool', 'romney-sheep', 'border-leicester', 'karakul'],
  ['merino', 'rambouillet', 'corriedale', 'romney-sheep'],
  ['dorper', 'katahdin', 'suffolk-sheep', 'texel'],
  ['poll-dorset', 'hampshire-down', 'suffolk-sheep', 'border-leicester'],
  ['plymouth-rock', 'new-hampshire-chicken', 'sussex-chicken', 'wyandotte'],
  ['orpington', 'brahma-chicken', 'cornish-chicken', 'plymouth-rock'],
  ['silkie', 'brahma-chicken', 'orpington', 'wyandotte'],
  ['marans', 'sussex-chicken', 'rhode-island-red', 'new-hampshire-chicken'],
  ['leghorn', 'australorp', 'rhode-island-red', 'marans'],
];
export function breedPeers(slug: string) {
  return [...new Set(groups.filter((g) => g.includes(slug)).flat())].filter(
    (id) => id !== slug,
  );
}
