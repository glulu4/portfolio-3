import {useState} from "react";
import {Category, ProjectData, projects} from "../../public/projects";

export const useProjects = () => {
    const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

    // The view swap is animated by <AnimatePresence mode="wait">, so state can
    // flip immediately instead of being delayed by a timer.
    const handleProjectClick = (project: ProjectData) => {
        setSelectedProject(project);
    };

    const handleBackClick = () => {
        setSelectedProject(null);
    };

    // This function will be called by PillButton when categories are toggled
    const handleCategoriesChange = (categories: string[]) => {
        setSelectedCategories(categories);
    };

    const filteredProjects = selectedCategories.length > 0
        ? projects.filter(project => selectedCategories.includes(project.category))
        : projects;

    return {
        // State
        selectedProject,
        selectedCategories,

        // Actions
        handleProjectClick,
        handleBackClick,
        handleCategoriesChange,

        // Computed values
        filteredProjects,
    };
};
