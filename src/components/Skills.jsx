

const Skills = () => {
     const skills = [
    'Java',
    'Spring Boot',
    'React.js',
    'JavaScript',
    'HTML',
    'CSS',
    'MySQL',
    'GitHub'
  ];
  return (
   <section id="skills" className="skills">
      <h2>Skills</h2>

      <div className="skill-container">
        {
          skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <h3>{skill}</h3>
            </div>
          ))
        }
      </div>
    </section>
  )
}

export default Skills
