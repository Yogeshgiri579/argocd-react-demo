import React, { useState } from 'react';
import './App.css';

const techStack = [
  ['React', 'UI'], ['Vite', 'Build'], ['Docker', 'Container'],
  ['GitHub', 'Source of truth'], ['Argo CD', 'GitOps sync'],
  ['Kubernetes', 'Runtime'],
];
const socialLinks = [
  ['YouTube', 'https://www.youtube.com/c/CloudDevOpsHub'],
  ['Instagram', 'https://www.instagram.com/clouddevopshub/'],
  ['LinkedIn', 'https://www.linkedin.com/in/vikasratnawat/'],
  ['GitHub', 'https://github.com/CloudDevOpsHub'],
];
const heart = 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z';
const plus = 'M12 5v14M5 12h14';
const shareIcon = 'M12 15V3m0 0L7 8m5-5 5 5M5 13v7h14v-7';

function Icon({ d }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d={d} /></svg>;
}

export default function App() {
  const [version, setVersion] = useState(1);
  const [status, setStatus] = useState('Synced');
  const [liked, setLiked] = useState(false);
  const [note, setNote] = useState('');

  function pushCommit() {
    setStatus('OutOfSync');
  }

  function sync() {
    setStatus('Syncing');
    setTimeout(() => {
      setVersion(previous => previous + 1);
      setStatus('Synced');
    }, 1400);
  }

  async function share() {
    const data = { title: 'Argo CD demo by CloudDevOpsHub', url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setNote('Link copied');
      }
    } catch {
      setNote('Copy the address bar link to share');
    }
  }

  return (
    <div className="page">
      <header>
        <p className="brand">CloudDevOpsHub</p>
        <h1>Argo CD demo</h1>
        <p>Change Git, sync, and watch Kubernetes roll out the new version.</p>
      </header>
      <section className={`app ${status.toLowerCase()}`} aria-label="Simulated Argo CD application">
        <div className="bar">
          <span className="status" aria-live="polite">{status}</span>
          <div>
            <button onClick={pushCommit} disabled={status !== 'Synced'}>1. Push commit</button>
            <button className="primary" onClick={sync} disabled={status !== 'OutOfSync'}>2. Sync</button>
          </div>
        </div>
        <div className="tree">
          <div className="node"><b>clouddevopshub-app</b><small>Application</small></div>
          <div className="node"><b>web</b><small>Deployment v{version}</small></div>
          <div className="pods">
            {[1, 2, 3].map(pod => (
              <div className="node pod" key={`${version}-${pod}`}>
                <b>pod {pod}</b><small>v{version}</small>
              </div>
            ))}
          </div>
        </div>
        <p className="hint">Simulation for learning. It does not touch a real cluster.</p>
      </section>
      <section>
        <h2>Tech stack</h2>
        <ul className="stack">
          {techStack.map(([name, description]) => (
            <li key={name}><b>{name}</b><span>{description}</span></li>
          ))}
        </ul>
      </section>
      <section className="mentor">
        <div className="avatar" aria-hidden="true">VR</div>
        <h2>Vikas Ratnawat</h2>
        <p>Founder, CloudDevOpsHub. Cloud, DevOps and AI mentor.</p>
        <div className="actions">
          <button onClick={() => setLiked(!liked)} aria-pressed={liked} className="like"><Icon d={heart} /> {liked ? 'Liked' : 'Like'}</button>
          <button onClick={share}><Icon d={shareIcon} /> Share</button>
        </div>
        <p className="note" aria-live="polite">{note}</p>
        <div className="actions">
          {socialLinks.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer"><Icon d={plus} /> {name}</a>
          ))}
        </div>
      </section>
      <footer><a href="https://www.clouddevopshub.com" target="_blank" rel="noreferrer">clouddevopshub.com</a></footer>
    </div>
  );
}
