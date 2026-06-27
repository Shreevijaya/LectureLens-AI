import { FiClock, FiEye, FiYoutube } from 'react-icons/fi';
import './VideoDetails.css';

function VideoDetails({ video, sourceUrl }) {
  return (
    <section className="video-details glass-card">
      <img src={video.thumbnail} alt="" />
      <div className="video-details-copy">
        <span className="eyebrow">Source lecture</span>
        <h2>{video.title}</h2>
        <p>{video.summary}</p>
        <div className="video-meta">
          <span><FiYoutube /> {video.channel}</span>
          <span><FiClock /> {video.duration}</span>
          <span><FiEye /> {video.views}</span>
        </div>
        <a href={sourceUrl || video.url} target="_blank" rel="noreferrer">
          {sourceUrl || video.url}
        </a>
      </div>
    </section>
  );
}

export default VideoDetails;
