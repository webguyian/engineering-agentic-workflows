import { useState } from 'react';
import './ProjectList.scss';

const STATUS_FILTERS: any = [
  'all',
  'active',
  'on-hold',
  'completed',
  'at-risk'
];

function ProjectList(props: any) {
  const projects: any[] = props.projects || [];
  const onProjectClick: any = props.onProjectClick;
  const [activeFilter, setActiveFilter] = useState<any>('all');

  const handleFilterClick = (filter: any) => {
    setActiveFilter(filter);
  };

  const filteredProjects: any = projects.filter((project: any) => {
    if (activeFilter === 'all') return true;
    return project.status === activeFilter;
  });

  const sortedProjects: any = [...filteredProjects].sort((a: any, b: any) => {
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
  });

  const handleItemClick = (_e: any, project: any) => {
    if (onProjectClick) {
      onProjectClick(project);
    }
  };

  const formatDate = (dateString: any) => {
    const date: any = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="project-list">
      <div className="list-header">
        <h3>Active Projects</h3>
        <div className="filter-controls">
          {STATUS_FILTERS.map((filter: any) => (
            <button
              key={filter}
              className={`filter-button ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => handleFilterClick(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {sortedProjects.length === 0 ? (
        <div className="empty-list">No projects match the selected filter.</div>
      ) : (
        <div className="project-items">
          {sortedProjects.map((project: any, index: any) => (
            <div
              key={project.id || index}
              className="project-item"
              onClick={(e: any) => handleItemClick(e, project)}
            >
              <div className="project-info">
                <div className="project-name">{project.name}</div>
                <div className="project-client">{project.client}</div>
              </div>
              <div className="project-meta">
                <span className="project-deadline">
                  {formatDate(project.deadline)}
                </span>
                <span className={`status-badge ${project.status}`}>
                  {project.status.charAt(0).toUpperCase() +
                    project.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectList;
