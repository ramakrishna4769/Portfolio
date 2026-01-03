const skills = [
  'Python',
  'JavaScript',
  'React',
  'HTML',
  'CSS',
  'Bootstrap',
  'Node.js',
  'Express',
  'REST APIs',
  'SQL',
  'SQLite',
  'JWT',
  'bcrypt',
  'Git',
  'GitHub',
]

const Skills = () => (
  <section>
    <h2>Skills</h2>
    <ul className="skills">
      {skills.map(skill => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  </section>
)

export default Skills
