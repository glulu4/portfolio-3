"use client";
import React, {useEffect, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import ProjectHero from "@/components/ProjectHero";
import WorkRow from "@/components/WorkRow";
import {Category, ProjectData} from "../../../public/projects";
import clsx from "clsx";
import Links from "@/components/Links";
import {Loader2} from "lucide-react";
import {useProjects} from "../../hooks/useProjects";
import {PillButton} from "@/components/PillButton";
import {DURATION, EASE_OUT, fadeUp, staggerContainer} from "@/lib/motion";

const Page = () => {
    const [videoLoaded, setVideoLoaded] = useState(false);

    const [width, setWidth] = useState(0);

    useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth * 0.8);
        };

        handleResize(); // Set initial width
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const {
        selectedProject,
        handleProjectClick,
        handleBackClick,
        handleCategoriesChange,
        filteredProjects,
    } = useProjects();

    function renderProjectDetails(project: ProjectData) {
        return (
            <motion.div
                key={project.title}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit="exit"
            >
                <motion.button
                    variants={fadeUp}
                    type="button"
                    onClick={handleBackClick}
                    aria-label="Back to all projects"
                    className="mb-6 -ml-4 inline-flex min-h-11 items-center rounded-md px-4 py-2 text-base font-medium text-hoverColor transition-colors duration-300 ease-smooth hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hoverColor focus-visible:ring-offset-2 focus-visible:ring-offset-black active:bg-white/15 sm:text-xl"
                >
                    ← Back
                </motion.button>
                <motion.h1 variants={fadeUp} className="text-4xl w-full sm:text-7xl font-bold text-whitesmoke">
                    {project.title}
                </motion.h1>

                <motion.div variants={fadeUp} className="mt-10 sm:w-5/6">
                    <p className="text-lg sm:text-xl font-medium sm:leading-10 text-whitesmoke">{project.description}</p>
                </motion.div>

                {project.link && (
                    <motion.div variants={fadeUp} className="mt-5">
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-lg sm:text-xl font-medium text-hoverColor transition-opacity duration-300 hover:opacity-75"
                        >
                            View Project
                        </a>
                    </motion.div>
                )}
            </motion.div>
        );
    }

    const filterOptions: Category[] = Object.values(Category).map((category) => category);

    return (
        <div className="relative">
            <ProjectHero
                onVideoReady={() => setVideoLoaded(true)}
                video="/videos/tennis.mp4"
                header={
                    <AnimatePresence mode="wait">
                        {!selectedProject && (
                            <motion.div
                                key="work-header"
                                variants={staggerContainer}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="flex flex-col w-full items-start space-y-4"
                            >
                                <motion.h1 variants={fadeUp} className="text-6xl sm:text-8xl font-bold text-textSec">
                                    Work
                                </motion.h1>
                                <motion.div variants={fadeUp}>
                                    <Links />
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                }>
                <AnimatePresence mode="wait">
                    {!videoLoaded ? (
                        <motion.div
                            key="loader"
                            initial={{opacity: 0}}
                            animate={{opacity: 1}}
                            exit={{opacity: 0}}
                            transition={{duration: DURATION.fast, ease: EASE_OUT}}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <Loader2 className="h-16 w-16 animate-spin text-white" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="content"
                            style={{width: width}}
                            initial={{opacity: 0}}
                            animate={{opacity: 1}}
                            transition={{duration: DURATION.base, ease: EASE_OUT}}
                        >
                            <AnimatePresence mode="wait">
                                {!selectedProject ? (
                                    <motion.div
                                        key="project-list"
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        variants={staggerContainer}
                                    >
                                        <motion.div variants={fadeUp}>
                                            <PillButton
                                                className="relative"
                                                filterOptions={filterOptions}
                                                onCategoriesChange={handleCategoriesChange}
                                            />
                                        </motion.div>

                                        <motion.div
                                            variants={staggerContainer}
                                            className={clsx(
                                                "flex flex-col space-y-8 sm:max-w-7xl mx-auto h-[70vh] py-4 relative",
                                                "overflow-scroll overflow-x-visible"
                                            )}
                                        >
                                            <AnimatePresence initial={false} mode="popLayout">
                                                {filteredProjects.map((item) => (
                                                    <motion.div
                                                        key={item.title}
                                                        // position-only layout keeps the text from
                                                        // scale-distorting while rows reflow
                                                        layout="position"
                                                        variants={fadeUp}
                                                        onClick={() => handleProjectClick(item)}
                                                    >
                                                        <WorkRow
                                                            title={item.title}
                                                            summary={item.summary}
                                                            skills={item.skills}
                                                            category={item.category}
                                                        />
                                                    </motion.div>
                                                ))}
                                            </AnimatePresence>
                                        </motion.div>
                                    </motion.div>
                                ) : (
                                    // Project Details View
                                    renderProjectDetails(selectedProject)
                                )}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </AnimatePresence>
            </ProjectHero>
        </div>
    );
};

export default Page;
