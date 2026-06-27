import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Features from '../../components/home/Features/Features.jsx';
import Hero from '../../components/home/Hero/Hero.jsx';
import './Landing.css';

function Landing() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = (event) => {
    event.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      navigate('/dashboard', { state: { sourceUrl: url || 'https://www.youtube.com/watch?v=lecturelens-demo' } });
    }, 1600);
  };

  return (
    <div className="landing-page">
      <Hero url={url} setUrl={setUrl} onGenerate={handleGenerate} loading={loading} />
      <Features />
    </div>
  );
}

export default Landing;
