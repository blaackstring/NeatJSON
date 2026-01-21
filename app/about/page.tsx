import React from 'react';

const aboutData = {
    title: "About NeatJSON",
    description: (
        <>
            Welcome to <span className="text-[#caffc5a4] font-semibold">{`{ NeatJSON }`}</span>, your go-to tool for handling JSON data.
            We understand that working with raw JSON can be messy and hard to read. Our mission is to provide developers,
            data analysts, and curious minds with a clean, efficient, and user-friendly interface to format, validate,
            and understand their data structures.
        </ >
    ),
    featuresTitle: "Our Features",
    features: [
        {
            title: "Real-time Formatting",
            description: "Paste your messy JSON and see it instantly beautified."
        },
        {
            title: "Syntax Validation",
            description: "Detect errors in your JSON structure immediately."
        },
        {
            title: "Collapsible Trees",
            description: "Navigate through deep nesting with ease."
        },
        {
            title: "Dark Mode Interface",
            description: "Easy on the eyes for those late-night coding sessions."
        }
    ],
    whyUseTitle: "Why Use NeatJSON?",
    whyUseDescription: "Whether you are debugging an API response, configuring a server, or just trying to read a complex configuration file, NeatJSON simplifies the process. We prioritize speed and privacy—your data is processed locally in your browser and is never sent to our servers.",
    footerText: "Built with passion by developers, for developers."
};

const colors="#caffc5a4" 


export default function About() {
    return (
        <div className="container mx-auto px-4 py-12 text-gray-300">
            <div className="max-w-3xl mx-auto bg-[#1e293b] p-8 rounded-lg shadow-xl border border-gray-700">
                <h1 className   ={`text-4xl font-bold mb-6 text-[${colors}] font-mono`}>{aboutData.title}</h1>

                <p className=" mb-6 leading-relaxed">
                    {aboutData.description}
                </p>

                <h2 className={`text-2xl font-semibold text-[${colors}] mb-4 font-mono`}>{aboutData.featuresTitle}</h2>
                <ol className={`list-disc list-inside  mb-6 space-y-2`}>
                    {aboutData.features.map((feature, index) => (
                        <li key={index}>
                            <strong className={`list-disc list-inside text-[${colors}] mb-6 space-y-2`}>{feature.title}:</strong> {feature.description}
                        </li>
                    ))}
                </ol>

                <h2 className={`text-2xl font-semibold mb-4 text-[${colors}] font-`}>{aboutData.whyUseTitle}</h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                    {aboutData.whyUseDescription}
                </p>

                <p className="text-gray-400 text-sm italic">
                    {aboutData.footerText}
                </p>
            </div>
        </div>
    );
}
