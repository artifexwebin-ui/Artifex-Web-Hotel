import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, BookOpen, Star } from "lucide-react";

const designs = [
    {
        id: 1,
        title: "The Royal Orchard",
        category: "Luxury Resort",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
        description: "Elegant and immersive experience for premium resorts with booking integration.",
        link: "#"
    },
    {
        id: 2,
        title: "Urban Stay",
        category: "City Hotel",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
        description: "Clean, modern design focused on business travelers and city explorers.",
        link: "#"
    },
    {
        id: 3,
        title: "Seaside Haven",
        category: "Beachfront Villa",
        image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop",
        description: "Relaxing visual aesthetic for vacation rentals and beach houses.",
        link: "#"
    },
    {
        id: 4,
        title: "Mountain Retreat",
        category: "Boutique Hotel",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop",
        description: "Cozy and atmospheric design for mountain lodges and boutique stays.",
        link: "#"
    },
    {
        id: 5,
        title: "Wellness Sanctuary",
        category: "Spa Resort",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop",
        description: "Serene layout focused on wellness packages and spa amenities.",
        link: "#"
    },
    {
        id: 6,
        title: "Grand Palace",
        category: "Heritage Hotel",
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop",
        description: "Classic and majestic design for heritage properties.",
        link: "#"
    }
];

const DesignCatalogue = () => {
    const featuredDesign = designs[0];
    const gridDesigns = designs.slice(1);

    return (
        <div className="min-h-screen bg-background">
            <Helmet>
                <title>Design Catalogue | Hotel Website Examples - Artifex Web</title>
                <meta name="description" content="Explore our library of premium hotel website templates and case studies. Modern, mobile-first designs crafted for hospitality businesses." />
                <link rel="canonical" href="https://artifexweb.in/design-catalogue" />
            </Helmet>
            <Navbar />

            <main className="pt-24 pb-16">
                <section className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                            Design Catalogue
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Explore our collection of premium, professionally crafted designs tailored for hotels, resorts, and vacation rentals.
                        </p>
                    </motion.div>

                    {/* Featured Design Section */}
                    {featuredDesign && (
                        <div className="mb-20">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7 }}
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <Star className="text-primary fill-primary" size={20} />
                                    <span className="text-sm font-bold uppercase tracking-wider text-primary">Featured Design</span>
                                </div>
                                <div className="group relative rounded-3xl overflow-hidden border border-border bg-card shadow-lg hover:shadow-2xl transition-all duration-300">
                                    <div className="grid md:grid-cols-2 gap-0">
                                        <div className="relative h-64 md:h-auto min-h-[300px] md:min-h-[450px] overflow-hidden">
                                            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300 z-10" />
                                            {featuredDesign.image ? (
                                                <img
                                                    src={featuredDesign.image}
                                                    alt={featuredDesign.title}
                                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-secondary/30 flex items-center justify-center">
                                                    <BookOpen className="w-20 h-20 text-muted-foreground/50" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-8 md:p-12 flex flex-col justify-center">
                                            <div className="text-sm font-medium text-primary mb-3">
                                                {featuredDesign.category}
                                            </div>
                                            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-card-foreground">
                                                {featuredDesign.title}
                                            </h3>
                                            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                                {featuredDesign.description}
                                            </p>
                                            <a
                                                href={featuredDesign.link}
                                                target={featuredDesign.link.startsWith("http") ? "_blank" : "_self"}
                                                rel={featuredDesign.link.startsWith("http") ? "noopener noreferrer" : ""}
                                                className="inline-flex w-fit items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bold rounded-full hover:bg-primary/90 transition-all hover:gap-3 shadow-md border border-primary/20"
                                            >
                                                View Live Demo <ArrowRight size={18} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    )}

                    {/* Standard Grid Layout */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {gridDesigns.map((design, index) => (
                            <motion.div
                                key={design.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-card hover:shadow-xl transition-all duration-300"
                            >
                                <div className="relative h-60 overflow-hidden">
                                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300 z-10" />
                                    {design.image ? (
                                        <img
                                            src={design.image}
                                            alt={design.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-secondary/30 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700">
                                            <BookOpen className="w-16 h-16 text-muted-foreground/50" />
                                        </div>
                                    )}
                                    <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm text-foreground">
                                            <ExternalLink size={20} />
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                                        {design.category}
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors">
                                        {design.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
                                        {design.description}
                                    </p>

                                    <a
                                        href={design.link}
                                        target={design.link.startsWith("http") ? "_blank" : "_self"}
                                        rel={design.link.startsWith("http") ? "noopener noreferrer" : ""}
                                        className="inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors hover:gap-3 mt-auto"
                                    >
                                        View Demo <ArrowRight size={16} />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default DesignCatalogue;
