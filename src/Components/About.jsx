const About = () => {
    return (
        <section id="about" className="bg-gray-50 py-32">
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Header */}
                <div className="mb-20">
                    <p className="text-emerald-600 font-semibold tracking-wide mb-2">
                        PROFESSIONAL OVERVIEW
                    </p>

                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
                        Engineering Digital Experiences
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-20">

                    {/* LEFT – EXECUTIVE SUMMARY */}
                    <div className="space-y-7 text-gray-600 leading-relaxed">

                        <p>
                            I am a professional web developer focused on designing and building
                            high-quality, scalable and user-centric web applications. My work
                            combines technical excellence with thoughtful design to deliver
                            reliable digital solutions.
                        </p>

                        <p>
                            With a structured and detail-oriented approach, I develop clean,
                            maintainable codebases that align with modern industry standards
                            and best practices.
                        </p>

                        <p>
                            I collaborate effectively with clients and teams to translate
                            complex requirements into functional, intuitive and performance-driven
                            web experiences.
                        </p>

                        <p>
                            My objective is to contribute meaningful value through technology,
                            delivering solutions that support business goals and enhance user
                            engagement.
                        </p>

                        <div className="pt-6">
                            <a
                                href="#contact"
                                className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-medium 
                                 hover:bg-emerald-500 hover:text-white transform hover:-translate-y-1 
                                 hover:shadow-lg transition duration-300"
                            >
                                Discuss a Project 🤝
                            </a>

                        </div>

                    </div>

                    {/* RIGHT – PROFESSIONAL CAPABILITIES */}
                    <div>

                        <h3 className="text-2xl font-bold text-gray-900 mb-10">
                            Core Competencies
                        </h3>

                        <div className="grid gap-6">

                            <div className="bg-white p-6 rounded-xl border border-gray-100">
                                <h4 className="font-semibold text-gray-900 mb-2">
                                    Frontend Architecture
                                </h4>
                                <p className="text-gray-500 text-sm">
                                    Developing structured, modular and scalable interfaces with a focus on performance and usability.
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-gray-100">
                                <h4 className="font-semibold text-gray-900 mb-2">
                                    Modern Web Development
                                </h4>
                                <p className="text-gray-500 text-sm">
                                    Building applications using contemporary frameworks, tools and best practices.
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-gray-100">
                                <h4 className="font-semibold text-gray-900 mb-2">
                                    Code Quality & Maintainability
                                </h4>
                                <p className="text-gray-500 text-sm">
                                    Writing clean, efficient and reusable code to ensure long-term project sustainability.
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-gray-100">
                                <h4 className="font-semibold text-gray-900 mb-2">
                                    User Experience Focus
                                </h4>
                                <p className="text-gray-500 text-sm">
                                    Creating intuitive and accessible interfaces that deliver seamless user interactions.
                                </p>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-gray-100">
                                <h4 className="font-semibold text-gray-900 mb-2">
                                    Collaboration & Communication
                                </h4>
                                <p className="text-gray-500 text-sm">
                                    Working closely with stakeholders to deliver solutions aligned with business objectives.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default About;
