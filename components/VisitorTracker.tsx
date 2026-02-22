"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";

function getRegionBucket(country: string): string {
    const india = ["India"];
    const usa = ["United States"];
    const europe = [
        "United Kingdom", "Germany", "France", "Italy", "Spain", "Netherlands",
        "Sweden", "Norway", "Denmark", "Finland", "Poland", "Portugal", "Austria",
        "Belgium", "Switzerland", "Czech Republic", "Romania", "Hungary", "Greece",
        "Bulgaria", "Croatia", "Slovakia", "Ukraine", "Serbia", "Ireland",
    ];
    const asia = [
        "China", "Japan", "South Korea", "Singapore", "Malaysia", "Thailand",
        "Vietnam", "Indonesia", "Philippines", "Bangladesh", "Pakistan", "Sri Lanka",
        "Nepal", "Myanmar", "Cambodia", "Taiwan", "Hong Kong",
    ];

    if (india.includes(country)) return "India";
    if (usa.includes(country)) return "USA";
    if (europe.includes(country)) return "Europe";
    if (asia.includes(country)) return "Asia";
    return "Other";
}

export default function VisitorTracker() {
    useEffect(() => {
        const track = async () => {
            try {
                // Deduplicate: only track once per session
                if (sessionStorage.getItem("visit_tracked")) return;

                const res = await fetch("https://ipapi.co/json/");
                const data = await res.json();
                const region = getRegionBucket(data.country_name || "Unknown");

                await supabase.from("visitors").insert({ region });
                sessionStorage.setItem("visit_tracked", "true");
            } catch {
                // Silently fail — tracking should never break the site
            }
        };

        track();
    }, []);

    return null;
}
