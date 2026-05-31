function Achievements() {
  const achievements = [
    { year: '2024', title: 'International Photography Award', description: 'Won first place in portrait category' },
    { year: '2023', title: 'Best Wedding Photographer', description: 'Regional award for excellence' },
    { year: '2022', title: 'National Geographic Feature', description: 'Published in travel photography section' },
    { year: '2021', title: 'Exhibition at Art Gallery', description: 'Solo exhibition of landscape photography' }
  ]

  return (
    <section className="achievements-section">
      <div className="container">
        <h2 className="section-title">Achievements & Awards</h2>
        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <div key={index} className="achievement-card">
              <div className="year">{achievement.year}</div>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
