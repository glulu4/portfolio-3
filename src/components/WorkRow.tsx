import clsx from "clsx";
import {Skill} from "../../public/projects";

interface WorkRowProps {
    title: string;
    skills: Skill[];
    category: string;
}

const EASE = "ease-smooth";

const WorkRow = ({title, skills, category}: WorkRowProps) => {
    return (
        <div
            className={clsx(
                "group flex w-full items-center justify-between py-4",
                "border-b border-gray-500 hover:border-hoverColor",
                "cursor-pointer overflow-x-visible transform-gpu",
                "transition-colors duration-300", EASE
            )}
        >
            <h2
                className={clsx(
                    "text-textTert text-xl sm:text-3xl font-bold flex-1 text-left",
                    "transform-gpu transition-[transform,color] duration-300", EASE,
                    "group-hover:translate-x-2 group-hover:text-whitesmoke"
                )}
            >
                {title}
            </h2>
            <p
                className={clsx(
                    "hidden lg:block text-sm sm:text-lg lg:text-xl text-gray-400 flex-1 text-center",
                    "transition-opacity duration-300", EASE,
                    "opacity-70 group-hover:opacity-100"
                )}
            >
                {skills.join(" / ")}
            </p>
            <div className="flex-1 text-right">
                <span
                    className={clsx(
                        "inline-block text-lg text-textTert sm:text-3xl",
                        "transform-gpu transition-[transform,color] duration-300", EASE,
                        "group-hover:-translate-x-2 group-hover:text-hoverColor"
                    )}
                >
                    {category}
                </span>
            </div>
        </div>
    );
};

export default WorkRow;
