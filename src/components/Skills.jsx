import React from 'react';

const Skills = () => {
    const skills = [
        { name: "Canva", level: "80%" },
        { name: "CapCut", level: "60%" },
        { name: "Figma", level: "30%" },
        { name: "React", level: "10%" },
        { name: "Flutter", level: "1%" },
    ];

    return (
        <section id="skills" className="py-24 px-6 md:px-12 lg:px-16 border-t border-border bg-white">
            <div className="flex flex-col md:flex-row gap-16">
                <div className="md:w-1/3">
                    <h2 className="text-sm font-mono text-muted tracking-widest mb-4 uppercase">(03) — Skillset</h2>
                    <h3 className="text-3xl font-bold text-black mb-6">Tools & <br/>Technologies.</h3>
                    <p className="text-muted text-sm leading-relaxed">
                        Perkembangan kemampuan teknis yang terus diasah seiring berjalannya semester perkuliahan dan proyek pribadi.
                    </p>
                </div>

                <div className="md:w-2/3 w-full space-y-10">
                    {skills.map((skill, index) => (
                        <div key={index} className="group">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-xl font-medium text-black group-hover:translate-x-2 transition-transform duration-300">
                                    {skill.name}
                                </span>
                                <span className="text-sm font-mono text-muted">{skill.level}</span>
                            </div>
                            
                            {/* Bar Minimalis Hitam */}
                            <div className="w-full h-[1px] bg-gray-300 relative">
                                <div 
                                    className="absolute top-0 left-0 h-[1px] bg-black transition-all duration-1000 ease-out"
                                    style={{ width: skill.level }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;