import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [iss, setIss] = useState(null);
  const [people, setPeople] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetchISS();
    fetchPeople();
    fetchNews();
  }, []);

  const fetchISS = async () => {
    try {
      const res = await axios.get(
        "http://api.open-notify.org/iss-now.json"
      );
      setIss(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchPeople = async () => {
    try {
      const res = await axios.get(
        "http://api.open-notify.org/astros.json"
      );
      setPeople(res.data.people || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchNews = async () => {
    try {
      const res = await axios.get(
        `https://newsdata.io/api/1/news?apikey=${
          import.meta.env.VITE_NEWS_API_KEY
        }&language=en`
      );

      setNews(res.data.results || []);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        background: "#111",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1>ISS & News Dashboard</h1>

      <hr />

      <h2>ISS Location</h2>

      {iss ? (
        <div>
          <p>
            Latitude:
            {iss.iss_position.latitude}
          </p>

          <p>
            Longitude:
            {iss.iss_position.longitude}
          </p>
        </div>
      ) : (
        <p>Loading ISS...</p>
      )}

      <hr />

      <h2>People In Space</h2>

      <p>Total: {people.length}</p>

      {people.map((p, index) => (
        <div key={index}>
          {p.name} - {p.craft}
        </div>
      ))}

      <hr />

      <h2>Latest News</h2>

      {news.slice(0, 5).map((article, index) => (
        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{article.title}</h3>

          <p>{article.description}</p>

          <a
            href={article.link}
            target="_blank"
            style={{ color: "cyan" }}
          >
            Read More
          </a>
        </div>
      ))}
    </div>
  );
}