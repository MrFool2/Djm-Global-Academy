
import { NavLink } from "react-router-dom";

import {
  achievementHeading,
  achievementHighlights,
  achievementSelections,
  achievementTrophy,
} from "../../Data/AchievementsData";

import schoolImages from "../../Data/LinkData";

export default function Result() {
  return (
    <section id="results" className="results section">

      {/* Heading */}
      <div className="section-heading">
        <div>
          <span className="eyebrow">
            {achievementHeading.eyebrow}
          </span>

          <h2>{achievementHeading.title}</h2>

          <p>{achievementHeading.description}</p>
        </div>

        <NavLink
          to={achievementHeading.buttonLink}
          className="view-link"
        >
          {achievementHeading.buttonText}
        </NavLink>
      </div>

      <div className="results-grid">

        {/* Main Highlights */}
        {achievementHighlights.map((item) => (
          <div
            className={
              item.type === "score"
                ? "big-result-card"
                : "achievement-card"
            }
            key={item.id}
          >
            {item.type === "score" ? (
              <>
                <span>{item.title}</span>
                <strong>{item.value}</strong>
                <p>{item.description}</p>
              </>
            ) : (
              <>
                <div className="student-row">
                  {item.avatars.map((student) => (
                    <div className="student-avatar" key={student}>
                      {student}
                    </div>
                  ))}
                </div>

                <div className="achievement-bottom">
                  <strong>{item.value}</strong>

                  <div>
                    <b>{item.title}</b>
                    <small>{item.description}</small>
                  </div>

                  <span>+</span>
                </div>
              </>
            )}
          </div>
        ))}

        {/* Selection Cards */}
        {achievementSelections.map((item) => (
          <div className="selection-card" key={item.id}>
            <strong>{item.value}</strong>
            <span>{item.title}</span>
            <small>{item.description}</small>
          </div>
        ))}

        {/* Trophy Card */}
        <div
          className="trophy-card"
          style={{
            backgroundImage: `url(${schoolImages.students})`,
          }}
        >
          <div>
            <span>{achievementTrophy.firstLine}</span>
            <strong>
              {achievementTrophy.secondLine}
              <br />
              {achievementTrophy.thirdLine}
            </strong>
          </div>
        </div>

      </div>
    </section>
  );
}
