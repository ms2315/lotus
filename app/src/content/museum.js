// Everything written in the museum. `picture` is the number of a file in gallery/.

export const MUSEUM = {
  title: 'Her Museum',
  canvasLabel:
    'A bright white museum with four rooms. Arrow keys or W A S D walk, dragging looks around, and tapping the floor or a piece walks there.',
  hint: 'Tap the floor or a piece to walk there. Drag to look around. Arrow keys work too.',
};

/** What the guide says at the entrance. */
export const WELCOME = [
  'Welcome. I have been waiting to show you this place.',
  'Every wall here belongs to one person.',
  'There are portraits, sketches, statues and holograms. Walk with me, or go wherever you like.',
];

export const ROOMS = [
  { id: 'portraits', name: 'Portraits' },
  { id: 'sketches', name: 'Sketches' },
  { id: 'statues', name: 'Statues' },
  { id: 'holograms', name: 'Holograms' },
];

/** In the order of the guided walk. Rooms fill their places in this order too. */
export const EXHIBITS = [
  { id: 'lotus', room: 'hall', title: 'The White Lotus', text: 'The flower from the pond, carved in white marble on dark stone. This is where it all begins.' },

  { id: 'portrait-1', room: 'portraits', picture: 5, title: 'Golden Halo', text: 'Some people do not need the light turned on.' },
  { id: 'portrait-2', room: 'portraits', picture: 2, title: 'Three Arches', text: 'Every doorway looks better with her in it.' },
  { id: 'portrait-3', room: 'portraits', picture: 8, title: 'In Bloom', text: 'The lotus opened. It had good company.' },
  { id: 'portrait-4', room: 'portraits', picture: 7, title: 'The Medallion', text: 'An ordinary smile, framed like the treasure it is.' },
  { id: 'portrait-5', room: 'portraits', picture: 1, title: 'Moonrise', text: 'The moon came up to see what everyone was looking at.' },

  { id: 'sketch-1', room: 'sketches', picture: 5, title: 'Study in Pencil', text: 'Drawn slowly, because there was no hurry to look away.' },
  { id: 'sketch-2', room: 'sketches', picture: 3, title: 'Under the Hood', text: 'Cosy, unimpressed, and completely herself.' },
  { id: 'sketch-3', room: 'sketches', picture: 1, title: 'Looking Back', text: 'One glance over the shoulder, kept in pencil.' },
  { id: 'sketch-4', room: 'sketches', picture: 7, title: 'Half a Smile', text: 'The other half is saved for people she trusts.' },
  { id: 'sketch-5', room: 'sketches', picture: 6, title: 'Standing Tall', text: 'A few lines are enough when the subject is sure of herself.' },

  { id: 'statue-1', room: 'statues', picture: 2, title: 'Grace', text: 'Marble is patient. It had to be, to get this right.' },
  { id: 'statue-2', room: 'statues', picture: 8, title: 'Motion', text: 'Stone that has not noticed it is supposed to stand still.' },
  { id: 'statue-3', room: 'statues', picture: 6, title: 'Poise', text: 'Calm, and quietly in charge.' },
  { id: 'statue-4', room: 'statues', picture: 5, title: 'The Bust', text: 'Every museum has one face it is known for.' },

  { id: 'hologram-1', room: 'holograms', picture: 8, tint: '#2f8fb8', title: 'Sky', text: 'Made of light, like most good memories.' },
  { id: 'hologram-2', room: 'holograms', picture: 5, tint: '#c0607f', title: 'Rose', text: 'Soft light for a soft heart.' },
  { id: 'hologram-3', room: 'holograms', picture: 2, tint: '#b98420', title: 'Sunlight', text: 'Warm from every side.' },
  { id: 'hologram-4', room: 'holograms', picture: 6, tint: '#7a62bd', title: 'Lilac', text: 'The last light in the museum, and the one that stays on.' },
];
