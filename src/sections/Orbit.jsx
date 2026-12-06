import {useEffect, useRef} from 'react';
import avatar from '../assets/mei-avatar.webp';
import horizon from '../assets/mei-lensed-horizon.webp';

export function Orbit() {
  const figure = useRef(null);
  useEffect(() => {
    let active = true;
    let cleanup;
    import('../components/mei-orbit.js').then(({setupOrbit}) => {
      if (active) cleanup = setupOrbit(figure.current);
    }).catch(() => { /* The still illustration is already visible. */ });
    return () => { active = false; cleanup?.(); };
  }, []);
  return <>
    <div className="paper orbit-dedication">
      <img src={avatar} alt="Mei’s Discord profile picture" width="96" height="96" />
      <div><h2 aria-label="Mei">⁺˚⋆｡°✩ 𝙼𝚎𝚒 ✩°｡⋆˚⁺</h2><p>For Mei, my friend from Discord. Of all the places in the universe, I’m glad we found each other here.</p></div>
    </div>
    <figure ref={figure} className="mei-horizon">
      <div className="orbit-window">
        <img src={horizon} width="1600" height="900" alt="A pale disk bends above and below a black hole’s shadow." />
        <canvas hidden tabIndex={0} aria-label="Interactive black hole camera" aria-describedby="orbit-help" />
      </div>
      <div className="mei-orbit-controls" hidden>
        <p id="orbit-help">Drag or use the arrow keys to orbit. Scroll or use + / − to zoom.</p>
        <div role="group" aria-label="Black hole camera controls">
          <button type="button" data-orbit-zoom="1" aria-label="Zoom in">+</button>
          <button type="button" data-orbit-zoom="-1" aria-label="Zoom out">−</button>
          <button type="button" data-orbit-reset>Reset view</button>
          <button type="button" data-orbit-spin aria-pressed="true">Disk spin</button>
        </div>
      </div>
      <figcaption>FIG. 01 · THE EVENT HORIZON</figcaption>
    </figure>
  </>;
}
