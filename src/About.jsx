
import "./App.css";

export default function About() {
  return (
    <div className="about-page">
      <h2>About Weather App</h2>

      <p>
        Weather App is a simple and responsive application that
        provides current weather information for different cities.
      </p>

      <h2>Technologies Used</h2>

      <div className="about-container">
        <div className="about-card">
          <h3>React</h3>
          <p>Used to build the user interface and components.</p>
        </div>

        <div className="about-card">
          <h3>React Router</h3>
          <p>Used for navigation between different pages.</p>
        </div>

        <div className="about-card">
          <h3>Axios</h3>
          <p>Used to fetch live weather data from the API.</p>
        </div>

        <div className="about-card">
          <h3>OpenWeatherMap API</h3>
          <p>Provides current weather information for selected cities.</p>
        </div>

        <div className="about-card">
          <h3>Local Storage</h3>
          <p>Stores the user's preferred temperature unit.</p>
        </div>
      </div>
    </div>
  );
}
