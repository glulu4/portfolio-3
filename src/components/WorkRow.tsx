import clsx from "clsx";
import {Skill} from "../../public/projects";

interface WorkRowProps {
    title: string;
    summary: string;
    skills: Skill[];
    category: string;
}

const EASE = "ease-smooth";

const WorkRow = ({title, summary, skills, category}: WorkRowProps) => {
    return (
        <div
            className={clsx(
                "group flex w-full items-center justify-between py-4",
                "border-b border-gray-500 hover:border-hoverColor",
                "cursor-pointer overflow-x-visible transform-gpu",
                "transition-colors duration-300", EASE
            )}
        >
            <div className="flex-1 text-left">
                <h2
                    className={clsx(
                        "text-textTert text-xl sm:text-3xl font-bold",
                        "transform-gpu transition-[transform,color] duration-300", EASE,
                        "group-hover:translate-x-2 group-hover:text-whitesmoke"
                    )}
                >
                    {title}
                </h2>
                {/* Always shown on touch screens; revealed on hover from md up.
                    The 0fr -> 1fr grid row animates height without measuring it. */}
                <div
                    className={clsx(
                        "grid md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]",
                        "transition-[grid-template-rows] duration-300", EASE
                    )}
                >
                    <p
                        className={clsx(
                            "overflow-hidden pt-1 text-sm sm:text-base text-gray-300",
                            "md:opacity-0 md:group-hover:opacity-100 md:group-hover:translate-x-2",
                            "transform-gpu transition-[transform,opacity] duration-300", EASE
                        )}
                    >
                        {summary} →
                    </p>
                </div>
            </div>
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
