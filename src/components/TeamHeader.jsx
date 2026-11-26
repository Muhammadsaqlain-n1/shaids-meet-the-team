import logo from '../assets/shaids-logo.png';

export default function TeamHeader({ academicYear, subtitle = 'Our Hive of Innovators' }) {
  return (
    <header className="team-header">
      <div className="team-header__brand">
        <img
          className="team-header__logo"
          src={logo}
          alt="SHAIDS — Students Hive of AI & DS, DMCE"
          width="66"
          height="66"
        />
        <span className="team-header__brand-copy">
          <span className="team-header__brand-name">SHAIDS</span>
          <span className="team-header__brand-sub">Students Hive of AI &amp; DS · DMCE</span>
        </span>
      </div>

      <div className="team-header__inner">
        <p className="team-header__eyebrow">Datta Meghe College of Engineering</p>
        <h1 className="team-header__title">MEET THE TEAM</h1>
        <p className="team-header__subtitle">{subtitle}</p>
        <p className="team-header__year">
          <span className="team-header__year-dot" aria-hidden="true" />
          Academic Year {academicYear}
        </p>
      </div>
    </header>
  );
}
