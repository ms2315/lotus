# Lotus

A 3D lotus on moonlit water whose petals are written in many languages.
Built with React, three.js and Vite. Live at https://ms2315.github.io/lotus/

## Work on it

```sh
cd app
npm install
npm run dev      # local server with live reload
npm run build    # writes ../index.html and ../assets
```

## Deploy

GitHub Pages serves the root of `main`. Run `npm run build`, then commit and push
the result together with the source. Do not edit `index.html` or `assets/` in the
root by hand: they are build output, and the next build overwrites them.

## Structure

```
index.html, assets/     build output that GitHub Pages serves
app/
  index.html            page shell, fonts, metadata
  src/
    App.jsx             puts the three layers together
    content/            all wording: messages and petal phrases
    hooks/              useExperience (gate > blooming > welcome > playing), useFadeSwap
    components/
      Gate/             opening messages and password
      LotusStage/       canvas, view buttons, bridge to the 3D scene
      WelcomeDialog/    greeting and introduction
      Button/, FontPreloader/
    lib/                math, reduced motion, password check
    styles/             global styles; the rest are CSS modules
    scene/              the 3D pond, independent of React
      LotusScene.js     renderer, frame loop, public methods
      objects/          lotus, water, lily pads, droplets, fireflies, sky
      controls/         camera rig, picking, pointer and keyboard input
      effects/          glow
      textures/         petal writing, leaf veins
      shaders/          GLSL
```

three.js is pinned to 0.128: later versions changed colour handling, which would
alter the look of the scene.
