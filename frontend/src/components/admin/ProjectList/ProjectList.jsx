import ProjectItem from "../ProjectItem/ProjectItem";
import "./ProjectList.css";

function ProjectList({ projects, onEdit }) {
	return (
		<div className="project-list">
			{projects.map((project) => (
				<ProjectItem
					key={project._id}
					project={project}
					onEdit={onEdit}
				/>
			))}
		</div>
	);
}

export default ProjectList;
