import "./comp-styles/WelcomeBanner.css";

type WelcomeBannerProps = {
  user: string;
};

function WelcomeBanner({ user }: WelcomeBannerProps) {
  return (
    <div className="welcome-banner">
      <h2>Welcome Back, {user}!</h2>
    </div>
  );
}

export default WelcomeBanner;
