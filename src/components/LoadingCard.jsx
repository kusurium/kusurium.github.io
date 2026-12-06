import catgirls from '../assets/nekopara-loading.gif';
import still from '../assets/divider.webp';
import ribbons from '../assets/cloud-divider.webp';
import {siteWordmark} from '../data/profile';

export function LoadingCard({ title }) {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-card">
        <img className="loading-ribbons" src={ribbons} alt="" />
        <p className="site-wordmark" aria-hidden="true">{siteWordmark}</p>
        <strong>{title === 'Home' ? 'Opening the café…' : `Opening ${title}…`}</strong>
        <picture>
          <source srcSet={still} media="(prefers-reduced-motion: reduce)" />
          <img src={catgirls} width="960" height="197" alt="" />
        </picture>
        <div className="loading-paws" aria-hidden="true"><span>🐾</span><span>🤍</span><span>🐾</span></div>
      </div>
    </div>
  );
}
