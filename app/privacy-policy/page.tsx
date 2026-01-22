import { privacyPolicyData } from "@/constants/constants";
export default function PrivacyPolicy() {
    return (
        <div className="container mx-auto px-2 py-12 ">
            <div className="max-w-3xl mx-auto  p-8 rounded-lg shadow-xl border border-gray-700">
                <h1 className={`text-4xl font-bold mb-2 font-mono `} >
                    {privacyPolicyData.title}
                </h1>
                <p className=" text-sm mb-8">
                    Last Updated: {privacyPolicyData.lastUpdated}
                </p>

                <ol className="space-y-6 pl-4">
                    {privacyPolicyData.sections.map((section, index) => (
                        <li key={index} className={`list-decimal  text-xl list list-item`}>
                  <h2 className={`text-xl font-semibold mb-3 font-mono `} >
                                {section.title}
                 </h2>
                 <p className=" text-lg leading-relaxed">
                                {section.content}
                     </p>
                        </li>
                    ))}
                </ol>

                <div className="mt-8 pt-6 border-t border-gray-600">
                    <p className=" text-sm italic">
                        This privacy policy is part of our commitment to transparency and user protection. Your privacy is important to us.
                    </p>
                </div>
            </div>
        </div>
    );
}
