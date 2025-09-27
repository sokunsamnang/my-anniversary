"use client";

import { useState, useEffect, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Flower2, Sparkles, Sun, Moon, Star, Lock } from "lucide-react";
import Image from "next/image";

export default function Home() {
    const [timeElapsed, setTimeElapsed] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passcode, setPasscode] = useState("");
    const [error, setError] = useState(false);

    // Customize these
    const anniversaryDate = useMemo(() => new Date("2023-09-27"), []);
    const coupleNames = { name1: "Nang", name2: "Tey" };
    const SECRET_CODE = "270923";

    useEffect(() => {
        setIsVisible(true);

        const calculateTime = () => {
            const now = new Date();
            const diff = now.getTime() - anniversaryDate.getTime();

            const seconds = Math.floor(diff / 1000);
            const minutes = Math.floor(seconds / 60);
            const hours = Math.floor(minutes / 60);
            const days = Math.floor(hours / 24);

            setTimeElapsed({
                days: days,
                hours: hours % 24,
                minutes: minutes % 60,
                seconds: seconds % 60,
            });
        };

        if (isAuthenticated) {
            calculateTime();
            const interval = setInterval(calculateTime, 1000);
            return () => clearInterval(interval);
        }
    }, [anniversaryDate, isAuthenticated]);

    useEffect(() => {
        if (isAuthenticated) {
            const imageInterval = setInterval(() => {
                setCurrentImageIndex((prev) => (prev + 1) % 6);
            }, 4000);
            return () => clearInterval(imageInterval);
        }
    }, [isAuthenticated]);

    const handleDigitClick = (digit: string) => {
        if (passcode.length < 6) {
            const newPasscode = passcode + digit;
            setPasscode(newPasscode);

            // Auto-submit when 6 digits are entered
            if (newPasscode.length === 6) {
                setTimeout(() => {
                    if (newPasscode === SECRET_CODE) {
                        setIsAuthenticated(true);
                        setError(false);
                    } else {
                        setError(true);
                        setPasscode("");
                        setTimeout(() => setError(false), 2000);
                    }
                }, 100);
            }
        }
    };

    const handleDelete = () => {
        setPasscode(passcode.slice(0, -1));
    };

    const loveReasons = [
        "Your beautiful smile that brightens my darkest days",
        "The way you hold my hand like it's the most precious thing",
        "How you make ordinary moments feel magical",
        "Your gentle soul and endless kindness",
        "The way you love me unconditionally",
        "Every adventure we share becomes a treasured memory",
    ];

    // Array of photo paths - add your photos to /public/assets/ folder
    const photos = [
        "/assets/Memory1.HEIC",
        "/assets/Memory2.HEIC",
        "/assets/Memory3.heic",
        "/assets/Memory4.JPG",
        "/assets/Memory5.JPG",
        "/assets/Memory6.jpg",
    ];

    if (!isAuthenticated) {
        return (
            <main className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 flex items-center justify-center px-4">
                <div className="max-w-md w-full">
                    <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0 p-8">
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4">
                                <Lock className="w-8 h-8 text-rose-500" />
                            </div>
                            <h1 className="text-2xl font-serif text-gray-800 mb-2">
                                Our Secret Garden
                            </h1>
                            <p className="text-sm text-gray-600">
                                Enter the passcode to unlock our love story
                            </p>
                        </div>

                        {/* Passcode Display */}
                        <div className="flex justify-center gap-2 mb-6">
                            {[...Array(6)].map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-12 h-12 border-2 rounded-lg flex items-center justify-center transition-all ${
                                        error
                                            ? "border-red-400 bg-red-50 animate-shake"
                                            : i < passcode.length
                                            ? "border-rose-400 bg-rose-50"
                                            : "border-gray-300 bg-gray-50"
                                    }`}
                                >
                                    <span className="text-2xl">
                                        {i < passcode.length ? "•" : ""}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {error && (
                            <p className="text-center text-red-500 text-sm mb-4 animate-fade-in">
                                Incorrect passcode. Try again!
                            </p>
                        )}

                        {/* Number Pad */}
                        <div className="grid grid-cols-3 gap-3 mb-4">
                            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map(
                                (num) => (
                                    <Button
                                        key={num}
                                        onClick={() => handleDigitClick(num)}
                                        className="h-14 text-lg font-semibold bg-white hover:bg-rose-50 border-2 border-rose-200 text-gray-700"
                                    >
                                        {num}
                                    </Button>
                                )
                            )}
                            <Button
                                onClick={() => handleDigitClick("0")}
                                className="col-span-2 h-14 text-lg font-semibold bg-white hover:bg-rose-50 border-2 border-rose-200 text-gray-700"
                            >
                                0
                            </Button>
                            <Button
                                onClick={handleDelete}
                                className="h-14 text-lg font-semibold bg-rose-100 hover:bg-rose-200 border-2 border-rose-300 text-rose-700"
                            >
                                ←
                            </Button>
                        </div>

                        <div className="text-center mt-6">
                            <p className="text-xs text-gray-500 italic flex items-center justify-center gap-1">
                                <Heart className="w-3 h-3 text-rose-400" />
                                Hint: Our special day
                                <Heart className="w-3 h-3 text-rose-400" />
                            </p>
                        </div>
                    </Card>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-pink-50 overflow-x-hidden">
            {/* Floating Rose Petals */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="rose-petal petal-1">🌹</div>
                <div className="rose-petal petal-2">🌸</div>
                <div className="rose-petal petal-3">🌷</div>
                <div className="rose-petal petal-4">💐</div>
            </div>

            {/* Hero Section - Elegant Title */}
            <section className="relative min-h-screen flex items-center justify-center px-4">
                <div
                    className={`text-center transition-all duration-2000 ${
                        isVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-10"
                    }`}
                >
                    {/* Decorative Frame */}
                    <div className="relative max-w-4xl mx-auto">
                        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
                            <Flower2 className="w-12 h-12 text-rose-300 animate-pulse-slow" />
                        </div>

                        <div className="vintage-border p-8 sm:p-12 md:p-16">
                            <div className="space-y-6">
                                {/* Date Established */}
                                <div className="flex items-center justify-center gap-4 text-rose-400">
                                    <div className="h-px w-16 bg-rose-300"></div>
                                    <span className="text-sm uppercase tracking-widest font-light">
                                        September 27, 2023
                                    </span>
                                    <div className="h-px w-16 bg-rose-300"></div>
                                </div>

                                {/* Names */}
                                <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gray-800 leading-tight">
                                    <span className="block text-3xl sm:text-4xl md:text-5xl mb-2 font-light italic text-rose-400">
                                        The Love Story of
                                    </span>
                                    <span className="fancy-text">
                                        {coupleNames.name1}
                                    </span>
                                    <span className="block my-2 text-2xl sm:text-3xl font-light">
                                        &
                                    </span>
                                    <span className="fancy-text">
                                        {coupleNames.name2}
                                    </span>
                                </h1>

                                {/* Romantic Quote */}
                                <p className="text-gray-600 italic text-base sm:text-lg max-w-2xl mx-auto font-light">
                                    &ldquo;Two souls with but a single thought,
                                    two hearts that beat as one&rdquo;
                                </p>
                            </div>
                        </div>

                        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                            <Heart className="w-10 h-10 text-rose-400 animate-heartbeat fill-rose-400" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Time Counter - Elegant Cards */}
            <section className="py-20 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl sm:text-4xl text-gray-800 mb-3">
                            Our Journey Together
                        </h2>
                        <div className="flex items-center justify-center gap-3 text-rose-400">
                            <Star className="w-4 h-4" />
                            <span className="text-sm uppercase tracking-widest">
                                Every Moment Counts
                            </span>
                            <Star className="w-4 h-4" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                        {[
                            {
                                value: timeElapsed.days,
                                label: "Days",
                                icon: <Sun className="w-5 h-5" />,
                            },
                            {
                                value: timeElapsed.hours,
                                label: "Hours",
                                icon: <Moon className="w-5 h-5" />,
                            },
                            {
                                value: timeElapsed.minutes,
                                label: "Minutes",
                                icon: <Star className="w-5 h-5" />,
                            },
                            {
                                value: timeElapsed.seconds,
                                label: "Seconds",
                                icon: <Heart className="w-5 h-5" />,
                            },
                        ].map((item) => (
                            <Card
                                key={item.label}
                                className="vintage-card overflow-hidden group hover:shadow-2xl transition-all duration-300"
                            >
                                <div className="p-6 sm:p-8 text-center">
                                    <div className="text-rose-400 mb-3 flex justify-center group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <div className="font-serif text-4xl sm:text-5xl text-gray-800 mb-2">
                                        {item.value.toLocaleString()}
                                    </div>
                                    <p className="text-sm text-gray-600 uppercase tracking-widest font-light">
                                        {item.label}
                                    </p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Photo Memory Lane */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl sm:text-4xl text-gray-800 mb-3">
                            Memory Lane
                        </h2>
                        <p className="text-gray-600 italic">
                            Moments that made us who we are
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* Photo Frame */}
                        <div className="relative">
                            <div className="vintage-photo-frame">
                                <div className="aspect-[4/5] bg-gradient-to-br from-rose-100 to-pink-100 relative overflow-hidden">
                                    {/* Photo display */}
                                    <Image
                                        src={photos[currentImageIndex]}
                                        alt={`Memory ${currentImageIndex + 1}`}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur p-4">
                                        <p className="text-center font-serif text-gray-700">
                                            Memory #{currentImageIndex + 1}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative corners */}
                            <div className="absolute -top-4 -left-4 text-4xl text-rose-300 opacity-50">
                                ✿
                            </div>
                            <div className="absolute -top-4 -right-4 text-4xl text-rose-300 opacity-50">
                                ✿
                            </div>
                            <div className="absolute -bottom-4 -left-4 text-4xl text-rose-300 opacity-50">
                                ✿
                            </div>
                            <div className="absolute -bottom-4 -right-4 text-4xl text-rose-300 opacity-50">
                                ✿
                            </div>
                        </div>

                        {/* Love Notes */}
                        <div className="space-y-4">
                            <h3 className="font-serif text-2xl text-gray-800 mb-6">
                                Things I Love About You
                            </h3>
                            {loveReasons.map((reason, index) => (
                                <div
                                    key={index}
                                    className="vintage-note p-4 transform hover:translate-x-2 transition-transform"
                                    style={{
                                        animationDelay: `${index * 0.1}s`,
                                    }}
                                >
                                    <p className="text-gray-700 italic flex items-start">
                                        <span className="text-rose-400 mr-3">
                                            ♥
                                        </span>
                                        {reason}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Love Letter Section */}
            <section className="py-20 px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="vintage-letter">
                        <div className="text-center mb-8">
                            <Flower2 className="w-12 h-12 text-rose-400 mx-auto mb-4" />
                            <h2 className="font-serif text-3xl sm:text-4xl text-gray-800">
                                A Letter to My Love
                            </h2>
                        </div>

                        <div className="space-y-4 text-gray-700 leading-relaxed">
                            <p className="font-serif text-xl">
                                My Darling {coupleNames.name2},
                            </p>

                            <p className="indent-8">
                                Since the day you came into my life, everything
                                has felt different. Brighter, happier, and more
                                complete. Being with you is the best part of my
                                days, and I can&apos;t imagine life without you.
                            </p>

                            <p className="indent-8">
                                You&apos;re my sunshine when I wake up, my
                                comfort when I fall asleep, and my happiness in
                                between. Your laugh makes me smile, and your
                                love gives me strength. With you, I&apos;ve
                                found home.
                            </p>

                            <p className="indent-8">
                                Thank you for loving me and for choosing this
                                life together, and for being my forever. I
                                can&apos;t wait to share many more days, years,
                                and memories with you.
                            </p>

                            <div className="text-right mt-8 space-y-2">
                                <p className="font-serif">
                                    Forever and Always yours,
                                </p>
                                <p className="font-serif text-xl">
                                    {coupleNames.name1} (Mab Mab)
                                </p>
                                <div className="flex justify-end gap-2 text-rose-400">
                                    <Heart className="w-4 h-4 fill-current" />
                                    <Heart className="w-4 h-4 fill-current" />
                                    <Heart className="w-4 h-4 fill-current" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Promise Section */}
            <section className="py-20 px-4 bg-gradient-to-t from-rose-50 to-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-serif text-3xl sm:text-4xl text-gray-800 mb-12">
                        Our Promises
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <Card className="vintage-card p-8">
                            <h3 className="font-serif text-xl text-gray-800 mb-4">
                                I Promise To...
                            </h3>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-center justify-center gap-2">
                                    <Sparkles className="w-4 h-4 text-rose-400" />
                                    Love you unconditionally
                                </li>
                                <li className="flex items-center justify-center gap-2">
                                    <Sparkles className="w-4 h-4 text-rose-400" />
                                    Support your dreams
                                </li>
                                <li className="flex items-center justify-center gap-2">
                                    <Sparkles className="w-4 h-4 text-rose-400" />
                                    Make you smile every day
                                </li>
                                <li className="flex items-center justify-center gap-2">
                                    <Sparkles className="w-4 h-4 text-rose-400" />
                                    Choose you, always
                                </li>
                            </ul>
                        </Card>

                        <Card className="vintage-card p-8">
                            <h3 className="font-serif text-xl text-gray-800 mb-4">
                                Together We Will...
                            </h3>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-center justify-center gap-2">
                                    <Star className="w-4 h-4 text-rose-400" />
                                    Build our dreams
                                </li>
                                <li className="flex items-center justify-center gap-2">
                                    <Star className="w-4 h-4 text-rose-400" />
                                    Create beautiful memories
                                </li>
                                <li className="flex items-center justify-center gap-2">
                                    <Star className="w-4 h-4 text-rose-400" />
                                    Weather any storm
                                </li>
                                <li className="flex items-center justify-center gap-2">
                                    <Star className="w-4 h-4 text-rose-400" />
                                    Love without limits
                                </li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 text-center">
                <div className="space-y-4">
                    <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-20 bg-rose-300"></div>
                        <Heart className="w-8 h-8 text-rose-400 fill-rose-400 animate-heartbeat" />
                        <div className="h-px w-20 bg-rose-300"></div>
                    </div>
                    <p className="font-serif text-2xl text-gray-800">
                        {coupleNames.name1} & {coupleNames.name2}
                    </p>
                    <p className="text-gray-600 italic text-sm">
                        &ldquo;And they lived happily ever after...&rdquo;
                    </p>
                </div>
            </footer>
        </main>
    );
}
