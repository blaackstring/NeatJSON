import { aboutData } from '@/constants/constants';

export default function About() {
    return (
        <div className="container mx-auto px-4 py-12 ">
            <div className="max-w-3xl mx-auto p-8 rounded-lg shadow-xl border border-gray-700">
                <h1 className   ={`title-colors text-4xl font-bold mb-6 font-mono `}>{aboutData.title}</h1>

                <p className=" mb-6 text leading-relaxed">
                    {aboutData.description}
                </p>

                <h2 className={`title-colors text-2xl font-semibold mb-4 font-mono text ] `}>{aboutData.featuresTitle}</h2>
                <ol className={`list-disc list-inside  mb-6 space-y-2`}>
                    {aboutData.features.map((feature, index) => (
                        <li key={index}>
                            <strong className={`list-disc list-inside  mb-6 space-y-2  `}>{feature.title}:</strong> {feature.description}
                        </li>
                    ))}
                </ol>

                <h2 className={`title-colors text-2xl font-semibold mb-4 `}>{aboutData.whyUseTitle}</h2>
                <p className="mb-6 leading-relaxed">
                    {aboutData.whyUseDescription}
                </p>

                <p className=" text-sm italic">
                    {aboutData.footerText}
                </p>
            </div>
        </div>
    );
}
