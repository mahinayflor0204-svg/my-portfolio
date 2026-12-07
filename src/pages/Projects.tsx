import ProjectCard from "../components/ProjectCard";
function Projects(){
  return (
    <main>
      <h1>Proejects</h1>

      <ProjectCard
      title="GlowBook – Salon Appointment Booking System"
      description="A salon booking system that allows customers to view salon services and schedule their appointments easily."
      tech="Sketch, Wireframe, UI Mockup"
      />
      <ProjectCard
      title="Student Enrollment Database"
      description="A database system designed to manage student information and enrollment records using related database tables."
      tech="MySQL, SQL"
      />
      <ProjectCard
      title="Library Journey – Book Borrowing System"
      description="A visual storyboard illustrating the step-by-step process of a student borrowing a book from the library, from searching for a book to successfully borrowing it."
      tech="Canva, UI/UX Design, Storyboarding"
      />

    </main>
  );
}

export default Projects;