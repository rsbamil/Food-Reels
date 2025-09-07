import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Home.css"; // Import CSS for styling

const Home = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.currentTime = 0; // Restart the video
            video.play(); // Play the video
          } else {
            video.pause(); // Pause the video when out of view
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the video is visible
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, [videos]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", { withCredentials: true })
      .then((response) => {
        console.log(response.data);

        setVideos(response.data.foodItems);
      })
      .catch(() => {
        /* noop: optionally handle error */
      });
  }, []);

  return (
    <div className="video-reel">
      {videos.map((video, index) => (
        <div key={video.id} className="video-container">
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={video.src}
            className="video"
            loop
            muted
            playsInline
          >
            Your browser does not support the video tag.
          </video>
          <p className="description">{video.description}</p>
          <button className="visit-store">Visit Store</button>
        </div>
      ))}
    </div>
  );
};

export default Home;
