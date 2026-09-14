"use client";
import React, {useRef, useState} from "react";
import {motion} from "framer-motion";
import Links from "./Links";
import {DURATION, EASE_OUT, fadeUp, staggerContainer} from "@/lib/motion";

interface HeroVideoProps {
    text?: string;
    secText?: string;
    video: string; // Changed from videos array to single video
}

const HeroVideo = ({text, secText, video}: HeroVideoProps) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [videoReady, setVideoReady] = useState(false);

    return (
        <div className="relative h-screen w-full overflow-hidden z-0 bg-black">
            <motion.video
                ref={videoRef}
                className="absolute top-0 left-0 h-full w-full object-cover"
                src={video}
                autoPlay
                muted
                playsInline
                loop
                onCanPlay={() => setVideoReady(true)}
                initial={{opacity: 0, scale: 1.06}}
                animate={videoReady ? {opacity: 1, scale: 1} : {opacity: 0, scale: 1.06}}
                transition={{duration: DURATION.slow * 2, ease: EASE_OUT}}
            />
            <div className="absolute top-0 left-0 z-10 flex h-full w-full flex-col items-left justify-center bg-black bg-opacity-50 text-textSec shadow-inner text-center px-6">
                <motion.div
                    className="absolute bottom-6 left-4 flex flex-col items-start px-6 md:px-16 space-y-5 md:space-y-8 sm:mb-5"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h1
                        variants={fadeUp}
                        className="text-6xl md:text-8xl font-bold text-left"
                    >
                        Gabby&nbsp;
                        <br className="block md:hidden ml-2" />
                        Lulu
                        <span className="text-lg text-hoverColor">
                            &copy;
                        </span>
                    </motion.h1>

                    <motion.div variants={fadeUp}>
                        <Links />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default HeroVideo;
