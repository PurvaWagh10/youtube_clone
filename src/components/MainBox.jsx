import { useEffect, useState } from "react";
import styles from "../css/MainBox.module.css";

const MainBox = () => {
  // Stores all videos
  const [state, setState] = useState([]);

  // Stores selected video ID
  const [selectedVideo, setSelectedVideo] = useState(null);

  async function apiData() {
    const params = {
      part: "snippet",
      chart: "mostPopular",
      maxResults: 10,
      regionCode: "IN",
      key: import.meta.env.VITE_YOUTUBE_API_KEY,
    };

    const url = `https://www.googleapis.com/youtube/v3/videos?${new URLSearchParams(
      params
    )}`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      console.log(data.items);

      setState(data.items);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    apiData();
  }, []);

  return (
    <>
      {/* Video Player */}

      {selectedVideo && (
        <div className={styles.player}>
          <iframe
            width="900"
            height="500"
            src={`https://www.youtube.com/embed/${selectedVideo}`}
            title="YouTube Video Player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}

      {/* Video List */}

      <main className={styles.main}>
        {state.map((video) => (
          <article
            key={video.id}
            className={styles.article}
            onClick={() => setSelectedVideo(video.id)}
          >
            <div>
              <img
                src={video.snippet.thumbnails.high.url}
                alt={video.snippet.title}
              />
            </div>

            <div>
              <h2>{video.snippet.title}</h2>
            </div>

            <div>
              <h3>{video.snippet.channelTitle}</h3>
            </div>
          </article>
        ))}
      </main>
    </>
  );
};

export default MainBox;