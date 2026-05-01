function ProjectItem({ project }) {
  return (
    <div className="project-item">
      {/* Placeholder icon like the mock-up */}
      <div className="item-icon">X</div> 
      <div className="item-details">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectItem;