import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-32 px-6 md:px-12 lg:px-16 border-t border-border bg-white">
            <div className="max-w-4xl">
                <h2 className="text-6xl md:text-8xl font-bold mb-12 tracking-tighter text-black">LET'S TALK.</h2>
                
                <form className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="group">
                            <label className="block text-xs text-muted uppercase tracking-wider mb-2">Your Name</label>
                            <input 
                                type="text" 
                                className="w-full bg-transparent border-b border-gray-300 py-4 text-black text-xl focus:outline-none focus:border-black transition-colors placeholder-gray-300" 
                                placeholder="John Doe" 
                            />
                        </div>
                        <div className="group">
                            <label className="block text-xs text-muted uppercase tracking-wider mb-2">Your Email</label>
                            <input 
                                type="email" 
                                className="w-full bg-transparent border-b border-gray-300 py-4 text-black text-xl focus:outline-none focus:border-black transition-colors placeholder-gray-300" 
                                placeholder="john@example.com" 
                            />
                        </div>
                    </div>
                    
                    <div className="group">
                        <label className="block text-xs text-muted uppercase tracking-wider mb-2">Message</label>
                        <textarea 
                            rows="2" 
                            className="w-full bg-transparent border-b border-gray-300 py-4 text-black text-xl focus:outline-none focus:border-black transition-colors resize-none placeholder-gray-300" 
                            placeholder="Tell me about your project..."
                        ></textarea>
                    </div>

                    <button type="button" className="inline-block border border-black px-10 py-4 text-sm font-bold tracking-widest text-black hover:bg-black hover:text-white transition-all duration-300 rounded-full mt-8">
                        SEND MESSAGE
                    </button>
                </form>

                <div className="mt-20 pt-10 border-t border-border flex flex-col md:flex-row justify-between text-muted text-sm gap-4">
                    <p>Based in Indonesia</p>
                    <p>riizki89nurwahid@gmail.com</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;