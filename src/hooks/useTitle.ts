import { useEffect } from "react";

export function useTitle(title: string) {
    useEffect(() => {
        const originalTitle = document.title;
        document.title = document.title + " " + title;

        // Cleanup function to restore the original title when the component unmounts
        return () => {
            document.title = originalTitle;
        };
    }, [title]);
}