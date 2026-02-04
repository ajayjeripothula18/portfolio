"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BsMoon, BsSun } from "react-icons/bs";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <button className="rounded-full p-2 bg-muted text-muted-foreground opacity-50 cursor-not-allowed">
                <BsMoon size={20} />
            </button>
        );
    }

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full p-2 bg-muted/50 hover:bg-muted transition-colors text-foreground"
            aria-label="Toggle theme"
        >
            {theme === "dark" ? <BsSun size={20} /> : <BsMoon size={20} />}
        </button>
    );
}
