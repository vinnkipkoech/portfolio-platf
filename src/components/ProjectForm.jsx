import { useState } from 'react';

function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({ title: '', description: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation: Ensure fields are not empty or just spaces
    if (formData.title.trim() === "" || formData.description.trim() === "") {
      alert("Please enter both a title and a description.");
      return;
    }

    onAddProject(formData);
    setFormData({ title: '', description: '' }); // Clear form inputs
  };

  return (
    <div className="project-form-container">
      <h2>Add Project</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <label>Title</label>
        <input 
          type="text" 
          value={formData.title}
          placeholder="Project Title"
          onChange={(e) => setFormData({...formData, title: e.target.value})}
        />
        
        <label>Description</label>
        <textarea 
          rows="4"
          value={formData.description}
          placeholder="Description of the project"
          onChange={(e) => setFormData({...formData, description: e.target.value})}
        ></textarea>
        
        <button type="submit" className="counter">Add</button>
      </form>
    </div>
  );
}

export default ProjectForm;