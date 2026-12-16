import './App.css';

import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
} from "react-router-dom";

// Only the home page ships in the main bundle; every other route (and the
// heavy libraries it pulls in) is fetched when it is first visited.
const About = lazy(() => import("./About/About"));
const MathHome = lazy(() => import("./Math/Math"));
const ComputerScienceHome = lazy(() => import("./ComputerScience/ComputerScience"));
const ProjectEuler = lazy(() => import("./ComputerScience/ProjectEuler"));
const ProjectEulerSolutionView = lazy(() => import("./ComputerScience/ProjectEulerSolutionView"));
const KevinBacon = lazy(() => import("./ComputerScience/KevinBacon"));
const YelpHelp = lazy(() => import("./ComputerScience/YelpHelp"));
const MathProject = lazy(() => import("./Math/MathProject"));
const BackWrapper = lazy(() => import("./BackWrapper"));
const BirthdayMessage = lazy(() => import("./BirthdayMessage"));

function App() {
  return (
    <Router>
      <main>
        {/*<nav className="header">
          <ul>
            <div className="header">
              <Link to="/">Home</Link>
            </div>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/users">Users</Link>
            </li>
          </ul>
        </nav>*/}

        {/* A <Switch> looks through its children <Route>s and
            renders the first one that matches the current URL. */}
        <Suspense fallback={null}>
        <Switch>
          <Route path="/project-euler/:problemId">
            <BackWrapper backPath="/project-euler" iconColor="#E8E8EC">
              <ProjectEulerSolutionView/>
            </BackWrapper>
          </Route>
          <Route path="/project-euler">
            <BackWrapper backPath="/computer-science" iconColor="#E8E8EC">
              <ProjectEuler/>
            </BackWrapper>
          </Route>
          <Route path="/cs/project/yelp-help">
            <BackWrapper backPath="/computer-science" iconColor="#E8E8EC">
              <YelpHelp />
            </BackWrapper>
          </Route>
          <Route path="/cs/project/kevin-bacon">
            <BackWrapper backPath="/computer-science" iconColor="#E8E8EC">
              <KevinBacon />
            </BackWrapper>
          </Route>
          <Route path="/math/project/:projectId">
            <BackWrapper backPath="/math" iconColor="#E8E8EC">
              <MathProject />
            </BackWrapper>
          </Route>
          <Route path="/j-luke-nelson-computer-science-showcase">
            <BackWrapper backPath="/" iconColor="#E8E8EC">
              <ComputerScienceHome />
            </BackWrapper>
          </Route>
          <Route path="/j-luke-nelson-math-showcase">
            <BackWrapper backPath="/" iconColor="#282c34">
              <MathHome />
            </BackWrapper>
          </Route>
          <Route path="/about-j-luke-nelson">
            <BackWrapper backPath="/" iconColor="#282c34">
              <About />
            </BackWrapper>
          </Route>
          <Route path="/happy-18th-bday-lily">
            <BirthdayMessage />
          </Route>
          <Route path="/">
            <Home />
          </Route>
        </Switch>
        </Suspense>
      </main>
    </Router>
  );
}

function Home() {
  return (
    <div className="home">
      <div className="passions">
        <div className="math-home">
          <Link to="/j-luke-nelson-math-showcase" className="home-link">
            <h2> Math </h2>
          </Link>
          <div className="about left-about">
            <Link to="/about-j-luke-nelson" className="small-link home-link">
              About
            </Link>
          </div>
        </div>
        <div className="computers-home">
          <Link to="/j-luke-nelson-computer-science-showcase" className="home-link">
            <h2> Computer Science </h2>
          </Link>
          <div className="about right-about">
            <Link to="/about-j-luke-nelson" className="small-link home-link">
              J. Luke Nelson
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
