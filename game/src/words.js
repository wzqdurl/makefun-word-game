// WORDMASH — the portmanteau deck.
//
// Every entry is a real portmanteau: two everyday words smashed into one.
// Each pair was picked because the blend is a word people actually use, and
// each carries a one-line note the game shows when the answer is revealed.
// Sources are plain lowercase words; the blend is the real dictionary word.

export const WORD_DECK = [
  { a: 'smoke', b: 'fog', blend: 'smog', note: "London's pea-soupers made this one famous." },
  { a: 'breakfast', b: 'lunch', blend: 'brunch', note: 'The meal that cannot decide what time it is.' },
  { a: 'motor', b: 'hotel', blend: 'motel', note: 'A hotel you drive right up to.' },
  { a: 'spoon', b: 'fork', blend: 'spork', note: 'The cutlery compromise.' },
  { a: 'friend', b: 'enemy', blend: 'frenemy', note: 'Keep them close, apparently.' },
  { a: 'chill', b: 'relax', blend: 'chillax', note: 'Relax, but make it cooler.' },
  { a: 'web', b: 'seminar', blend: 'webinar', note: 'A seminar that never leaves your desk.' },
  { a: 'gigantic', b: 'enormous', blend: 'ginormous', note: 'So big it needed two words.' },
  { a: 'mock', b: 'documentary', blend: 'mockumentary', note: 'A documentary that winks at you.' },
  { a: 'stay', b: 'vacation', blend: 'staycation', note: 'A holiday with zero airport queues.' },
  { a: 'information', b: 'commercial', blend: 'infomercial', note: 'An ad that really wants your time.' },
  { a: 'brother', b: 'romance', blend: 'bromance', note: 'A love story between best mates.' },
  { a: 'glamorous', b: 'camping', blend: 'glamping', note: 'Camping, but with a real bed.' },
  { a: 'costume', b: 'play', blend: 'cosplay', note: 'Dress up, taken very seriously.' },
  { a: 'emotion', b: 'icon', blend: 'emoticon', note: 'Feelings, typed as punctuation.' },
  { a: 'work', b: 'alcoholic', blend: 'workaholic', note: 'The only addiction with a desk.' },
  { a: 'network', b: 'etiquette', blend: 'netiquette', note: 'Manners for the internet.' },
  { a: 'education', b: 'entertainment', blend: 'edutainment', note: 'Learning disguised as fun.' },
  { a: 'documentary', b: 'drama', blend: 'docudrama', note: 'True story, with actors.' },
  { a: 'simultaneous', b: 'broadcast', blend: 'simulcast', note: 'One show, every channel at once.' },
  { a: 'telephone', b: 'marathon', blend: 'telethon', note: 'A marathon of phone calls for charity.' },
  { a: 'picture', b: 'element', blend: 'pixel', note: 'The smallest dot that makes a picture.' },
  { a: 'modulator', b: 'demodulator', blend: 'modem', note: 'It modulates, it demodulates, it connects.' },
  { a: 'malicious', b: 'software', blend: 'malware', note: 'Software with bad intentions.' },
  { a: 'chuckle', b: 'snort', blend: 'chortle', note: 'Lewis Carroll invented this laugh in 1871.' },
  { a: 'snake', b: 'shark', blend: 'snark', note: 'A bite with a sneer in it.' },
  { a: 'fan', b: 'magazine', blend: 'fanzine', note: 'A magazine made by fans, for fans.' },
  { a: 'helicopter', b: 'airport', blend: 'heliport', note: 'An airport, but smaller and louder.' },
  { a: 'camera', b: 'recorder', blend: 'camcorder', note: 'Film it and keep it in one box.' },
  { a: 'fantastic', b: 'fabulous', blend: 'fantabulous', note: 'Too good for just one adjective.' },
  { a: 'guess', b: 'estimate', blend: 'guesstimate', note: 'An estimate with a shrug.' },
  { a: 'advertisement', b: 'editorial', blend: 'advertorial', note: 'An ad pretending to be an article.' },
  { a: 'breath', b: 'analyzer', blend: 'breathalyzer', note: 'It analyses your breath, obviously.' },
  { a: 'cyber', b: 'space', blend: 'cyberspace', note: 'Where the internet lives.' },
  { a: 'dance', b: 'exercise', blend: 'dancercise', note: 'A workout that forgot it is a workout.' },
  { a: 'electricity', b: 'execute', blend: 'electrocute', note: 'A shocking combination, literally.' },
  { a: 'foreign', b: 'exchange', blend: 'forex', note: 'Money that travels.' },
  { a: 'free', b: 'premium', blend: 'freemium', note: 'Free to start, premium to finish.' },
  { a: 'hash', b: 'tag', blend: 'hashtag', note: 'The # that organises the internet.' },
  { a: 'internet', b: 'citizen', blend: 'netizen', note: 'A citizen of the internet.' },
  { a: 'man', b: 'explain', blend: 'mansplain', note: 'Explaining, but condescendingly.' },
  { a: 'mega', b: 'phone', blend: 'megaphone', note: 'Your voice, but enormous.' },
  { a: 'news', b: 'broadcast', blend: 'newscast', note: 'The news, on air.' },
  { a: 'ipod', b: 'broadcast', blend: 'podcast', note: 'Radio that fits in your pocket.' },
  { a: 'pulsating', b: 'star', blend: 'pulsar', note: 'A star that pulses like a lighthouse.' },
  { a: 'quasi', b: 'stellar', blend: 'quasar', note: 'Short for quasi-stellar radio source.' },
  { a: 'spiced', b: 'ham', blend: 'spam', note: 'Spiced ham, in a tin, forever.' },
  { a: 'tangerine', b: 'pomelo', blend: 'tangelo', note: 'A citrus that could not pick a parent.' },
];

/** How many pairs the deck holds. */
export const DECK_SIZE = WORD_DECK.length;
