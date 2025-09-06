import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function TopicDetails() {
  const { topic } = useParams();
  const [topicDetails, setTopicDetails] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.post('http://localhost:5000/topic-details', {
          topic: decodeURIComponent(topic),
        });
        setTopicDetails(res.data);
      } catch (err) {
        setError('❌ Failed to load topic details.');
        console.error(err);
      }
    };

    fetchDetails();
  }, [topic]);

  if (error)
    return (
      <div style={styles.wrapper}>
        <p>{error}</p>
      </div>
    );
  if (!topicDetails)
    return (
      <div style={styles.wrapper}>
        <p>Loading...</p>
      </div>
    );

  const youtubeUrl = topicDetails.youtube_url;
  const validYoutube = youtubeUrl && youtubeUrl !== 'N/A' && youtubeUrl.includes('v=');
  const youtubeId = validYoutube ? youtubeUrl.split('v=')[1]?.split('&')[0] : null;

  const description = topicDetails.description !== 'N/A' ? topicDetails.description : 'No description available.';
  const extraResources = Array.isArray(topicDetails.extra_resources)
    ? topicDetails.extra_resources.filter((res) => res !== 'N/A')
    : [];

  const normalizeUrl = (url) => {
    const trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
    return 'https://' + trimmed;
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={{ color: '#222' }}>{decodeURIComponent(topic)}</h2>

      {youtubeId ? (
        <iframe
          width="100%"
          height="360"
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ marginTop: '1rem', borderRadius: '10px' }}
        />
      ) : (
        <p style={{ fontStyle: 'italic', color: '#888' }}>🎥 No video available.</p>
      )}

      <p style={{ marginTop: '1.5rem', fontSize: '1rem', lineHeight: '1.6' }}>{description}</p>

      <h4 style={{ marginTop: '1.5rem' }}>📚 Extra Resources:</h4>
      {extraResources.length > 0 ? (
        <ul style={{ paddingLeft: '1.2rem' }}>
          {extraResources.map((res, i) => (
            <li key={i} style={{ marginBottom: '0.5rem' }}>
              <a href={normalizeUrl(res)} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff' }}>
                {res}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>No additional resources found.</p>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    padding: '2rem',
    fontFamily: 'sans-serif',
    maxWidth: '800px',
    margin: 'auto',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
  },
};

export default TopicDetails;
