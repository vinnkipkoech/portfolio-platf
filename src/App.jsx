import { useState, useEffect } from 'react';
import ProjectList from './components/ProjectList';
import SearchBar from './components/SearchBar';
import ProjectForm from './components/ProjectForm';
import './App.css';

const initialProjects = [
  { id: 1, title: "Project 1", description: "Description of the project" },
  { id: 2, title: "Project 2", description: "Description of the project" },
  { id: 3, title: "Project 3", description: "Description of the project" }
];

function App() {
  // Initialize state: Check localStorage first, otherwise use initialProjects
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("portfolio_projects");
    return saved ? JSON.parse(saved) : initialProjects;
  });
  
  const [searchTerm, setSearchTerm] = useState("");

  // Save to localStorage whenever the projects array changes
  useEffect(() => {
    localStorage.setItem("portfolio_projects", JSON.stringify(projects));
  }, [projects]);

  // Handler to add a new project object to the state
  const addProject = (newProject) => {
    const projectWithId = { ...newProject, id: Date.now() };
    setProjects([...projects, projectWithId]);
  };

  // Filter logic: Derived state for dynamic search results
  const displayedProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="main-header">
        <h1>Personal Project Showcase App</h1>
      </header>
      
      <main id="center">
        <ProjectForm onAddProject={addProject} />
        
        <SearchBar 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm} 
        />
        
        <ProjectList projects={displayedProjects} />
      </main>
    </div>
  );
}

export default App;