export default function Hero({ navLogo, session, navigate, onLogout }) {
  const go = (to) => (e) => {
    e.preventDefault();
    navigate(to);
  };
  return (
    <header className="hero">
      <div className="wrap">
        <nav>
          {navLogo && <img src={navLogo.previewUrl} alt="Unstoppable" />}
          <div className="nav-right">
            <div className="account">
              <span className="who">{session.email}</span>
              {session.role === 'admin' && <a href="/admin" onClick={go('/admin')}>Admin panel</a>}
              <button className="linkbtn" onClick={onLogout}>Sign out</button>
            </div>
          </div>
        </nav>
        <div className="eyebrow">Brand Assets</div>
        <h1>Unstoppable Media Kit</h1>
        <p className="hero-tagline">
          We believe every remarkable development <span className="script">deserves to become unforgettable.</span>
        </p>
      </div>
    </header>
  );
}
