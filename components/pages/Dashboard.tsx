import React from "react";
import { Layers, FileText, School, UserPlus } from "lucide-react";
import { useRouter } from "next/router";

const quickActions = [
    { label: "Add Cluster", icon: Layers, href: "/clusters/new", color: "bg-blue-50 text-blue-500 hover:bg-blue-100" },
    { label: "Add Report", icon: FileText, href: "/reports/new", color: "bg-orange-50 text-orange-500 hover:bg-orange-100" },
    { label: "Add School", icon: School, href: "/schools/new", color: "bg-green-50 text-green-500 hover:bg-green-100" },
    { label: "Add User", icon: UserPlus, href: "/users/new", color: "bg-purple-50 text-purple-500 hover:bg-purple-100" },
];

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
}

function getFormattedDate() {
    return new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

interface DashboardProps {
    userName?: string;
}

export default function Dashboard({ userName = "Grace Kamwendo" }: DashboardProps) {
    const router = useRouter();

    return (
        <div className="p-3 max-w-8xl mx-auto">
            {/* ====================================================== */}
            {/* HERO SECTION */}
            {/* ====================================================== */}

            <section className="px-5 lg:px-10 pt-2">
                <div
                    className="
      relative overflow-hidden
      rounded-[34px]
      bg-[#fff8f3]
      px-2 py-4
      lg:px-16 lg:py-16
      border border-orange-100
      shadow
    "
                >
                    {/* Decorative Circle */}
                    <div
                        className="
        absolute
        -top-20 -right-20
        w-[260px] h-[260px]
        rounded-full
        bg-orange-100/60
      "
                    />

                    {/* Content */}
                    <div className="relative z-10 text-center">
                        {/* Small Label */}
                        <div
                            className="
          uppercase tracking-[2px]
          text-orange-600
          font-semibold
          text-xs lg:text-sm
        "
                        >
                            ETT Malawi National Program Dashboard
                        </div>

                        {/* Heading */}
                        <h1
                            className="
          mt-2
          text-xl
          lg:text-2xl
          font-bold
          tracking-tight
          text-[#111827]
        "
                        >
                            ScaleUp ETT Program Management System
                        </h1>

                        {/* Public Access */}
                        <div className="mt-2 flex justify-center">
                            <div
                                className="
            inline-flex items-center gap-2
            px-5 py-2.5
            rounded-full
            bg-orange-50
            text-orange-700
            font-medium
            text-sm
          "
                            >
                                🌍 Public access
                            </div>
                        </div>

                        {/* Buttons */}
                        <div
                            className="
          mt-4
          flex flex-wrap
          items-center justify-center
          gap-4
        "
                        >
                            {/* Primary */}
                            <button
                                className="
            px-3 py-1
            rounded-md
            bg-orange-600
            hover:bg-orange-700
            text-white
            font-semibold
            text-sm lg:text-base
            transition-all duration-200
            shadow-sm
          "
                            >
                                View Coverage Map
                            </button>

                            {/* Outline */}
                            <button
                                className="
            px-3 py-1
            rounded-md
            border border-orange-300
            bg-white/70
            hover:bg-orange-50
            text-gray-800
            font-semibold
            text-sm lg:text-base
            transition-all duration-200
          "
                            >
                                Impact Stories
                            </button>

                            {/* Outline */}
                            <button
                                className="
            px-3 py-1
            rounded-md
            border border-orange-300
            bg-white/70
            hover:bg-orange-50
            text-gray-800
            font-semibold
            text-sm lg:text-base
            transition-all duration-200
          "
                            >
                                Report a Concern
                            </button>

                            {/* Secondary Primary */}
                            <button
                                className="
            px-3 py-1
            rounded-md
            bg-orange-600
            hover:bg-orange-700
            text-white
            font-semibold
            text-sm lg:text-base
            transition-all duration-200
            shadow-sm
          "
                            >
                                Staff Login
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ====================================================== */}
            {/* STATS SECTION */}
            {/* ====================================================== */}

            <section className="px-5 lg:px-10 py-6">
                <div
                    className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
      xl:grid-cols-6
      gap-5
    "
                >
                    {[
                        {
                            icon: "👨‍🎓",
                            value: "1,415+",
                            label: "Learners Reached",
                        },
                        {
                            icon: "🏫",
                            value: "2,964",
                            label: "Schools Covered",
                        },
                        {
                            icon: "📍",
                            value: "15",
                            label: "Districts Active",
                        },
                        {
                            icon: "🎓",
                            value: "666",
                            label: "TOTs Trained",
                        },
                        {
                            icon: "📘",
                            value: "17,4+",
                            label: "Sessions Conducted",
                        },
                        {
                            icon: "🌍",
                            value: "54%",
                            label: "Coverage Progress",
                        },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="
          bg-white
          border border-orange-100
          rounded-[10px]
          px-2 py-3
          text-center
          hover:shadow-md
          transition-all duration-200
        "
                        >
                            {/* Icon */}
                            <div
                                className="
            w-8 h-8
            mx-auto
            rounded-2xl
            bg-orange-50
            flex items-center justify-center
            text-2xl
          "
                            >
                                {item.icon}
                            </div>

                            {/* Value */}
                            <div
                                className="
            mt-2
            text-[16px]
            leading-none
            font-bold
            text-orange-600
          "
                            >
                                {item.value}
                            </div>

                            {/* Label */}
                            <div className="mt-1 text-gray-500 text-xs">
                                {item.label}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ====================================================== */}
            {/* IMPACT SECTION */}
            {/* ====================================================== */}

            <section className="px-5 lg:px-10 pb-10">
                <div
                    className="
      bg-white
      border border-orange-100
      rounded-[20px]
      p-2 lg:p-3
    "
                >
                    {/* Title */}
                    <h2
                        className="
        text-md lg:text-md
        font-bold
        text-gray-900
      "
                    >
                        Program Impact Across
                    </h2>

                    {/* Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-3">
                        {[
                            {
                                icon: "👦",
                                title: "Boys Empowerment",
                                desc: "Helping boys become respectful and responsible young men.",
                            },
                            {
                                icon: "👧",
                                title: "Girls Empowerment",
                                desc: "Building confidence, safety awareness and leadership skills.",
                            },
                            {
                                icon: "🌍",
                                title: "Community Protection",
                                desc: "Supporting safer schools and communities across Malawi.",
                            },
                        ].map((item) => (
                            <div
                                key={item.title}
                                className="
            rounded-[30px]
            border border-gray-200
            bg-[#fcfcfc]
            p-4
            flex items-start gap-5
            hover:shadow-md
            transition-all duration-200
          "
                            >
                                {/* Icon */}
                                <div
                                    className="
              min-w-[40px]
              h-[40px]
              rounded-md
              bg-gray-100
              flex items-center justify-center
              text-xl
            "
                                >
                                    {item.icon}
                                </div>

                                {/* Content */}
                                <div>
                                    <h3
                                        className="
                text-md lg:text-md
                font-bold
                text-gray-900
              "
                                    >
                                        {item.title}
                                    </h3>

                                    <p
                                        className="
                mt-1
                text-gray-500
                leading-8
                text-base lg:text-md
              "
                                    >
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
         

        </div>
    );
}