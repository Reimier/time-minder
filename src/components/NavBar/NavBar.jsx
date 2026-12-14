import './navbar.css';

export default function Navbar() {

  return (
    <header className="navbar">

      <div className="navbar-inner">
        <a href="#home" className="navbar-brand">
        <img className='navbar-icon' src={`${import.meta.env.BASE_URL}faviconMT.png`}></img>

          TimeMinder
        </a>


        <nav className="navbar-center">
        <a href="#home" className="middle-link">
          <i class="fa-solid fa-square-poll-vertical"></i> Overview
        </a>

        <a href="#home" className="middle-link">
          <i class="fa-solid fa-calendar"></i> Calendar
        </a>
        <a href="#home" className="middle-link">
          <i class="fa-solid fa-person-running"></i> Habits
        </a>

        <a href="#home" className="middle-link">
          <i class="fa-solid fa-rectangle-list"></i> List
        </a>
        </nav>

        <div className="navbar-right">
          <a href="#" className="navbar-cta">
            <i class="fa-solid fa-gear"></i>
          </a>

          <div className='profile'>

          </div>

        </div>
        
      </div>
    </header>
  );
}