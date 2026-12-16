"use client";
import React, {useState, useEffect} from "react";
import {usePathname} from "next/navigation";
import Modal from "./MyModal";
import ContactModal from "./ContactModal";
import SocialLinks from "./SocialLinks";
import clsx from "clsx";

/**
 * Scaling text re-rasterizes the glyphs and looks blurry mid-animation, so the
 * hover state uses a small lift plus a sliding underline instead.
 */
const LINK_CLASSES = clsx(
    "relative inline-block transform-gpu will-change-transform",
    "transition-[color,transform] duration-300 ease-smooth",
    "hover:text-hoverColor hover:-translate-y-0.5",
    "after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full",
    "after:origin-left after:scale-x-0 after:bg-hoverColor",
    "after:transition-transform after:duration-300 after:ease-smooth",
    "hover:after:scale-x-100"
);

export default function Links() {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [pathName, setPathName] = useState("");

    useEffect(() => {
        setPathName(window.location.pathname); // Ensure pathname is set after client renders
    }, []);

    const links = [
        {name: "Home", url: "/"},
        {name: "Work", url: "/projects"},
        {name: "Résumé", url: "/gabriel-lulu-resume.pdf"},
        {name: "Contact", url: "/contact"},
    ];

    const linksToDisplay = links.filter((link) => link.url !== pathName);

    return (
        <div className="pl-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-textTert text-lg sm:gap-x-6">
            {linksToDisplay.map((link) =>
                link.name === "Contact" ? (
                    <button
                        key={link.url}
                        onClick={() => setIsModalVisible(true)}
                        className={LINK_CLASSES}
                    >
                        {link.name}
                    </button>
                ) : (
                    <a
                        key={link.url}
                        href={link.url}
                        className={LINK_CLASSES}
                    >
                        {link.name}
                    </a>
                )
            )}
            <ContactModal isOpen={isModalVisible} setIsOpen={() => setIsModalVisible(false)}>
                <div className="pl-2">
                    <p className="text-white font-medium sm:text-lg tracking-widest">gabriel.lulu80@gmail.com</p>
                </div>
                <div className="pt-5">
                    <SocialLinks />
                </div>
            </ContactModal>
        </div>
    );
}
