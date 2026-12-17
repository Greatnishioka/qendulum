import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { easing } from "@/design/motion";

// ============ config ============

const backgroundColorMap = {
    error: {
        bg: "bg-error-light",
        border: "border-error",
        text: "text-error",
        fill: "fill-error",
        lightFill: "fill-error-light",
        stripe: "border-stripes-error",
    },
    success: {
        bg: "bg-success-light",
        border: "border-success",
        text: "text-success",
        fill: "fill-success",
        lightFill: "fill-success-light",
        stripe: "border-stripes-success",
    },
    info: {
        bg: "bg-info-light",
        border: "border-info",
        text: "text-info",
        fill: "fill-info",
        lightFill: "fill-info-light",
        stripe: "border-stripes-info",
    },
} as const;

// ============ type ============

type MessageType = keyof typeof backgroundColorMap;
type MessageBoxTheme = (typeof backgroundColorMap)[MessageType];

type props = {
    messageType: MessageType;
    message: string;
    className?: string;
};

export default function MessageBox({ messageType, message, className }: props) {
    const theme: MessageBoxTheme = backgroundColorMap[messageType];
    const [isVisible, setIsVisible] = useState(true);
    const [isRendered, setIsRendered] = useState(true);

    useEffect(() => {
        setIsVisible(true);
        setIsRendered(true);

        const fadeTimer = window.setTimeout(() => {
            setIsVisible(false);
        }, 5000);
        const removeTimer = window.setTimeout(() => {
            setIsRendered(false);
        }, 5480);

        return () => {
            window.clearTimeout(fadeTimer);
            window.clearTimeout(removeTimer);
        };
    }, [message, messageType]);

    // DOM から消す。
    if (!isRendered) {
        return null;
    }

    return (
        <motion.div
            style={{ transformOrigin: "50% 100%" }}
            initial={{ opacity: 0, scale: 0.001 }}
            animate={{
                opacity: isVisible ? 1 : 0,
                scale: isVisible ? [0.08, 1.02, 1] : [1, 1.02, 0.001],
            }}
            transition={{
                opacity: isVisible
                    ? { duration: 0.18, ease: "easeOut" }
                    : { duration: 0.16, delay: 0.26, ease: "easeOut" },
                scale: {
                    duration: isVisible ? 0.45 : 0.42,
                    times: [0, 0.5, 1],
                    ease: isVisible ? easing.outExpo : easing.inQuad,
                },
            }}
            className={`flex flex-col items-center justify-center ${className ?? ""}`}
        >
            <motion.div
                initial={{ y: 8, filter: "blur(1px)" }}
                animate={{
                    y: isVisible ? 0 : 8,
                    filter: isVisible ? "blur(0px)" : "blur(1px)",
                }}
                transition={{
                    duration: isVisible ? 0.44 : 0.26,
                    ease: isVisible ? easing.outExpo : easing.inQuad,
                }}
                className="flex flex-col items-center"
            >
                <div
                    className={`px-4 ${theme.stripe} border ${theme.border} ${theme.bg} rounded-md`}
                >
                    <div className={`min-w-75 ${theme.bg} border-x ${theme.border} px-4 py-2`}>
                        <p className={`text-xs ${theme.text} font-semibold text-center`}>
                            {message}
                        </p>
                    </div>
                </div>
                <svg
                    className="relative -top-0.5"
                    width="21"
                    height="17"
                    viewBox="0 0 21 17"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        className={theme.lightFill}
                        d="M0 0L9.52628 16.5C9.91118 17.1667 10.8734 17.1667 11.2583 16.5L20.7846 0H0Z"
                    />
                    <path
                        className={theme.fill}
                        d="M0.577148 1L9.52567 16.5C9.91057 17.1667 10.8732 17.1667 11.2581 16.5L20.2066 1H19.0525L10.3919 16L1.73127 1H0.577148Z"
                    />
                </svg>
            </motion.div>
        </motion.div>
    );
}
