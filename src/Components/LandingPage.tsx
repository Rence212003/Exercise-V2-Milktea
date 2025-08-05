import './LandingPage.css';
import MilkTeaImage from '../assets/Milk_Tae.jpg';

type Props = {
  onGetStarted: () => void;
};

function LandingPage({ onGetStarted }: Props) {
  return (
    <div className="landing-container">
      <header className="hero-section">
        <img src={MilkTeaImage} alt="Milk Tea" className="hero-image" />
        <div className="hero-text">
          <h1 className="hero-title">MilkTea Bliss</h1>
          <p className="hero-subtitle">Your Daily Dose of Sweet, Creamy Happiness</p>
          <button onClick={onGetStarted} className="get-started-button">
            Get Started
          </button>
        </div>
      </header>
    </div>
  );
}

export default LandingPage;
