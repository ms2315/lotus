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
  'Every wall here belongs to one person, Ankita ji.',
  'There are photographs, sketches, statues and holograms. Walk with me, or go wherever you like.',
];

export const ROOMS = [
  { id: 'photographs', name: 'Photographs' },
  { id: 'sketches', name: 'Sketches' },
  { id: 'statues', name: 'Statues' },
  { id: 'holograms', name: 'Holograms' },
];

/** In the order of the guided walk. Rooms fill their places in this order too. */
export const EXHIBITS = [
  { id: 'lotus', room: 'hall', title: 'The White Lotus', text: 'The flower from the pond, resting in marble. This is where it all begins.' },

  { id: 'photo-1', room: 'photographs', picture: 1, title: 'Evening Light', text: 'Some places are remembered for their towers. This one is remembered for her.' },
  { id: 'photo-2', room: 'photographs', picture: 2, title: 'Easy Smile', text: 'No reason needed. The room simply got brighter.' },
  { id: 'photo-3', room: 'photographs', picture: 5, title: 'Gold on Grey', text: 'The frame behind her tried its best to be the beautiful part.' },
  { id: 'photo-4', room: 'photographs', picture: 7, title: 'An Ordinary Day', text: 'The ordinary days are the ones worth keeping.' },
  { id: 'photo-5', room: 'photographs', picture: 8, title: 'The Twirl', text: 'One second of a dress in motion, held here for good.' },

  { id: 'sketch-1', room: 'sketches', picture: 5, title: 'Study in Pencil', text: 'Drawn slowly, because there was no hurry to look away.' },
  { id: 'sketch-2', room: 'sketches', picture: 3, title: 'Under the Hood', text: 'Cosy, unimpressed, and completely herself.' },
  { id: 'sketch-3', room: 'sketches', picture: 1, title: 'By the Pillar', text: 'Old stone, new story.' },
  { id: 'sketch-4', room: 'sketches', picture: 7, title: 'Half a Smile', text: 'The other half is saved for people she trusts.' },
  { id: 'sketch-5', room: 'sketches', picture: 6, title: 'Standing Tall', text: 'A few lines are enough when the subject is sure of herself.' },

  { id: 'statue-1', room: 'statues', picture: 2, title: 'Grace', text: 'Marble is patient. It had to be, to get this right.' },
  { id: 'statue-2', room: 'statues', picture: 8, title: 'Motion', text: 'Stone that has not noticed it is supposed to stand still.' },
  { id: 'statue-3', room: 'statues', picture: 6, title: 'Poise', text: 'Calm, and quietly in charge.' },
  { id: 'statue-4', room: 'statues', picture: 5, title: 'The Bust', text: 'Every museum has one face it is known for.' },

  { id: 'hologram-1', room: 'holograms', picture: 8, tint: '#2f8fb8', title: 'Sky', text: 'Made of light, like most good memories.' },
  { id: 'hologram-2', room: 'holograms', picture: 5, tint: '#c0607f', title: 'Rose', text: 'Soft light for a soft heart.' },
  { id: 'hologram-3', room: 'holograms', picture: 2, tint: '#b98420', title: 'Sunlight', text: 'Warm from every side.' },
  { id: 'hologram-4', room: 'holograms', picture: 7, tint: '#7a62bd', title: 'Lilac', text: 'The last light in the museum, and the one that stays on.' },
];
