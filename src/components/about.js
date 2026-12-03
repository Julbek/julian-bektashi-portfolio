import './about.css';
import BigLogo from './big-logo';
import {Link} from 'react-router-dom';

export default function About({darkModeOn, ViewProject}) {
  return (
    <div className="about--wrap" id="about">

      <img className="pattern" src="./assets/black_cat.png"></img>


      <div className="about--text--wrap" id={darkModeOn ? 'about--dark' : ''}>
        <p className="about--text">

          {' '}
          <b className='name'>Julian Bektashi</b> is a Designer and Art Director with over 10 years of experience, working at Percy & Reed, a premium London haircare brand, where he owns art direction and is co-developing the new brand identity.


          {' '}
        </p>

        <p className="about--text">
          {' '}
          {' '}
          He has led brand and marketing design for mywage, a payroll tech startup, and designed packaging for 300+ scientific toys at Clementoni, including its Science Museum range. He is also Art Director at UKAP Foundation, an educational charity, and works with professional services and startups as a freelancer.

        </p>

        <p className="about--text">
          {' '}
His architecture background (Master's in architecture)informs a systems-based approach to building scalable brands and digital experiences.

        </p>

        {/* <jb>
            <Link
              to="/julian-bektashi"
              style={{textDecoration: 'none', color: 'inherit'}}
            >
              <b>Julian Bektashi</b>
            </Link>
            <span className="tooltip">
              <Tooltip content={'AboutJulianBektashi'} />
            </span>
          </jb>
        
        
        
        
        <p className="about--text">
          It approaches <ev>design thinking <span className="tooltip">
              <Tooltip content={"DesignThinking"} />
            </span></ev>
          with an open mind and by
          <ev>cross-pollinating ideas <span className="tooltip">
              <Tooltip content={"ideas"} />
            </span></ev> and concepts while always taking into
          consideration the broader <ev>cultural context <span className="tooltip">
              <Tooltip content={"CulturalContext"} />
            </span></ev> and the limits and
          opportunities offered by the <ev>latest technologies <span className="tooltip">
              <Tooltip content={"LatestTechnologies"} />
            </span></ev>.
  </p>*/}

        {/*<p className="about--text">
          Different crafts and tools are often blended to{" "}
          <ev>serve the end result <span className="tooltip">
              <Tooltip content={"EndResult"} />
            </span></ev>, as part of a seamless, —brace yourself
          for another buzzword— <ev>holistic process! <span className="tooltip">
              <Tooltip content={"HolisticProcess"} />
            </span></ev> Based on the
          requirements of each project, <ev>3D imagery <span className="tooltip">
              <Tooltip content={"3D"} />
            </span></ev> and effects often
          meet <ev>graphic design <span className="tooltip">
              <Tooltip content={"GraphicDesign"} />
            </span></ev>, Ai stuff meets <ev>hand-made stuff <span className="tooltip">
              <Tooltip content={"HandMadeStuff"} />
            </span></ev>, typography meets
          <ev>Ai stuff <span className="tooltip">
              <Tooltip content={"AiStuff"} />
            </span></ev>, and <ev>semiotics <span className="tooltip">
              <Tooltip content={"Semiotics"} />
            </span></ev> meet 3D imagery again. On the other hand, when
          it comes to <ev>digital products <span className="tooltip">
              <Tooltip content={"DigitalProducts"} />
            </span></ev>, based on well established taxonomic conventions,  Julian Bektashi falls under the category of a
          <ev>unicorn <span className="tooltip">
              <Tooltip content={"Unicorn"} />
            </span></ev>.
  </p>*/}

        {/*<p className="about--text">
          Joscoyne prides itself
          for its <ev>honesty<span className="tooltip">
              <Tooltip content={"Honesty"} />
            </span></ev>, and strives for nothing less than the
          <ev>highest standards <span className="tooltip">
              <Tooltip content={"HighestStandards"} />
            </span></ev> the industry can offer. Come on then! Give it a
          chance! “We” are always on the look to form fruitful and possibly
          <ev>long term relationships <span className="tooltip">
              <Tooltip content={"LongTerm"} />
            </span></ev> with new clients!
</p>*/}
      </div>
    </div>
  );
}
