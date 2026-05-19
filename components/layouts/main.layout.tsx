import React, { useState, useEffect } from "react";
import Head from "next/head";
import {
    Menu,
    Shield,
    LogOut,
    MapPin,
    X,
    BarChart2,
    Layers,
    User,
    GraduationCap,
    BookOpen,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";

const Spinner = () => (
    <div className="flex items-center justify-center h-full">
        <svg
            className="animate-spin h-8 w-8 text-gray-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
            />
        </svg>
    </div>
);

const navItems = [
    { label: "Program Overview", href: "/", icon: BarChart2 },
    { label: "Coverage Map", href: "/coverage", icon: MapPin },
    { label: "Impact Stories", href: "/impact", icon: GraduationCap },
    { label: "Trainings", href: "/trainings", icon: BookOpen },
    { label: "Digital Curriculum", href: "/curriculum", icon: Layers },
    { label: "Report a Concern", href: "/concern", icon: Shield },
    { label: "About ETT", href: "/about", icon: User },
];

interface LayoutProps {
    children: React.ReactNode;
    userName?: string;
}

export default function Layout({
    children,
    userName = "Grace Kamwendo",
}: LayoutProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const checkScreen = () => {
            setIsDesktop(window.innerWidth >= 1024);
        };

        checkScreen();

        window.addEventListener("resize", checkScreen);

        return () => window.removeEventListener("resize", checkScreen);
    }, []);

    const handleSignOut = () => {
        // sign out logic
    };

    return (
        <>
            <Head>
                <title>{process.env.NEXT_PUBLIC_APP_NAME}</title>
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
            </Head>

            <div className="min-h-screen bg-[#f6f7fb] overflow-x-hidden">
                {/* ====================================================== */}
                {/* OVERLAY */}
                {/* ====================================================== */}



                {/* ====================================================== */}
                {/* MOBILE SIDEBAR */}
                {/* ====================================================== */}

                {!isDesktop && (
                    <aside
                        className={`
              fixed top-0 left-0 h-full w-[290px]
              bg-white z-50 shadow-2xl
              transition-transform duration-300 ease-in-out
              ${menuOpen
                                ? "translate-x-0"
                                : "-translate-x-full"
                            }
            `}
                    >
                        {/* Sidebar Header */}
                        <div className="h-16 border-b border-gray-200 px-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center">
                                    <MapPin size={16} className="text-white" />
                                </div>

                                <div className="leading-tight">
                                    <h2 className="text-sm font-semibold text-gray-800">
                                        ETT Malawi
                                    </h2>

                                    <p className="text-[11px] text-gray-400">
                                        Education Technology Tracker
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setMenuOpen(false)}
                                className="
                  w-8 h-8 rounded-full
                  flex items-center justify-center
                  hover:bg-gray-100
                  text-gray-500
                "
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Nav Items */}
                        <nav className="p-3 flex flex-col gap-1 mt-2">
                            {navItems.map(
                                ({ label, href, icon: Icon }) => {
                                    const isActive =
                                        router.pathname === href;

                                    return (
                                        <Link
                                            key={href}
                                            href={href}
                                            onClick={() => setMenuOpen(false)}
                                            className={`
                        flex items-center gap-3
                        px-4 py-3 rounded-xl
                        text-sm font-medium
                        transition-all duration-200
                        ${isActive
                                                    ? "bg-orange-50 text-orange-600"
                                                    : "text-gray-700 hover:bg-gray-100"
                                                }
                      `}
                                        >
                                            <Icon size={18} />
                                            {label}
                                        </Link>
                                    );
                                }
                            )}
                        </nav>

                        {/* Footer */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                            <button
                                onClick={handleSignOut}
                                className="
                  w-full flex items-center justify-center gap-2
                  px-4 py-3 rounded-xl
                  bg-red-50 text-red-600
                  hover:bg-red-100
                  text-sm font-medium
                  transition
                "
                            >
                                <LogOut size={18} />
                                Sign Out
                            </button>
                        </div>
                    </aside>
                )}

                {/* ====================================================== */}
                {/* PAGE WRAPPER */}
                {/* ====================================================== */}

                <div
                    className={`
            transition-all duration-300
            ${menuOpen ? "scale-[0.995]" : ""}
          `}
                >
                    {/* ====================================================== */}
                    {/* HEADER */}
                    {/* ====================================================== */}

                    <header className="sticky top-0 z-30">
                        {/* Top Header */}
                        <div
                            className="
                h-16 px-5 lg:px-6
                bg-white/95 backdrop-blur-md
                border-b border-gray-200
                flex items-center justify-between
              "
                        >
                            {/* LEFT */}
                            <div className="flex items-center gap-3">
                                {/* Menu Button */}
                                <button
                                    onClick={() =>
                                        setMenuOpen((prev) => !prev)
                                    }
                                    className="
                    w-10 h-10 rounded-xl
                    flex items-center justify-center
                    hover:bg-gray-100
                    text-orange-700
                    transition
                  "
                                >
                                    {menuOpen ? (
                                        <X size={20} />
                                    ) : (
                                        <Menu size={20} />
                                    )}
                                </button>

                                {/* Logo */}
                                <div className="flex items-center gap-2">
                                    <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center shadow-sm">
                                        <MapPin size={16} className="text-white" />
                                    </div>

                                    <div className="leading-tight">
                                        <span className="block text-[15px] font-semibold text-gray-800">
                                            ETT Malawi
                                        </span>

                                        <span className="text-[11px] text-gray-400">
                                            Education Teacher Trainer
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT */}
                            <div className="flex items-center gap-3">
                                <button
                                    className="
                    hidden md:flex items-center gap-2
                    px-3 py-2 rounded-xl
                    border border-gray-200
                    bg-white text-sm font-medium text-gray-700
                    hover:bg-gray-50
                  "
                                >
                                    <Shield size={15} />
                                    {userName}
                                </button>

                                <button
                                    onClick={handleSignOut}
                                    className="
                    px-4 py-2 rounded-full
                    bg-orange-600 hover:bg-orange-700
                    text-white text-sm font-semibold
                    transition
                  "
                                >
                                    Sign In
                                </button>
                            </div>
                        </div>

                        {/* ====================================================== */}
                        {/* DESKTOP HORIZONTAL OVERLAY MENU */}
                        {/* ====================================================== */}

                        {isDesktop && menuOpen && (
                            <div
                                className="
                  absolute top-16 left-0 right-0
                  z-50
                  px-4 pt-0
                  animate-in fade-in slide-in-from-top-2 duration-300
                "
                            >
                                <div
                                    className="
                    rounded-b-[28px]
                    overflow-hidden
                    shadow-2xl
                    border border-white/10
                    bg-gradient-to-r
                    from-[#4b2c22]
                    via-[#3a2b35]
                    to-[#2d3142]
                  "
                                >
                                    <div className="flex items-center gap-1 px-5 py-3 overflow-x-auto">
                                        {navItems.map(
                                            ({ label, href, icon: Icon }) => {
                                                const isActive =
                                                    router.pathname === href;

                                                return (
                                                    <Link
                                                        key={href}
                                                        href={href}
                                                        onClick={() =>
                                                            setMenuOpen(false)
                                                        }
                                                        className={`
                              flex items-center gap-2
                              whitespace-nowrap
                              px-4 py-3 rounded-xl
                              text-sm font-medium
                              transition-all duration-200
                              ${isActive
                                                                ? "bg-white/15 text-white"
                                                                : "text-gray-200 hover:bg-white/10 hover:text-white"
                                                            }
                            `}
                                                    >
                                                        <Icon size={16} />
                                                        <span>{label}</span>
                                                    </Link>
                                                );
                                            }
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </header>

                    {/* ====================================================== */}
                    {/* MAIN CONTENT */}
                    {/* ====================================================== */}

                    <div className="relative">
                        {/* Interaction blocker */}
                        {menuOpen && (
                            <div
                                onClick={() => setMenuOpen(false)}
                                className="bg-gray-300/55
        absolute inset-0 z-20
        cursor-not-allowed
      "
                            />
                        )}

                        <main
                            className={`
      min-h-screen
      transition-all duration-300
      ${menuOpen ? "blur-[2px]" : ""}
    `}
                        >
                            {children ?? <Spinner />}
                        </main>
                    </div>
                </div>
            </div>
        </>
    );
}