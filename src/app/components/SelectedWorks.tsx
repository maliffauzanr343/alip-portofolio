import { ImageWithFallback } from './figma/ImageWithFallback';
import fluxMediaImage from 'figma:asset/af51afaeb4a2148867233d4f0b32ec6d54b3a000.png';
import nesturaImage from 'figma:asset/27c1975210927658ad0d9f150af6d2a01b5127df.png';
import posterImage from 'figma:asset/1f2f8ee9bdd5bc2774a03d93e8419c0b0ce79819.png';
import iconVisualizationImage from 'figma:asset/dc8112b283971025489e66dd13d3b86614fd8092.png';

interface ProjectCardProps {
  image: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
}

function ProjectCard({ image, category, title, description, tags }: ProjectCardProps) {
  return (
    <div className="group relative rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300 hover:scale-[1.02]">
      {/* Image */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-white/5">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        {/* Category */}
        <p className="text-xs text-blue-400 font-medium tracking-wider uppercase">{category}</p>

        {/* Title */}
        <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-white/60 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:bg-white/10 hover:border-white/20 transition-all duration-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SelectedWorks() {
  const projects = [
    {
      image: nesturaImage,
      category: 'Brand Identity',
      title: 'Nestura',
      description: 'A fresh and modern apparel brand identity project, focusing on street aesthetics and premium clothing quality.',
      tags: ['Figma', 'Logo', 'Branding']
    },
    {
      image: posterImage,
      category: 'Graphic Design',
      title: 'Poster Design',
      description: 'A creative collection of promotional posters for food products and national events, combining appetizing visuals with bold typography.',
      tags: ['Graphic Design', 'Typography']
    },
    {
      image: iconVisualizationImage,
      category: 'Blender',
      title: '3D Icon Visualization',
      description: 'A clear and educational infographic explaining the fundamentals of color theory, including color wheels and harmonies.',
      tags: ['Blender', '3D Modeling', 'Rendering']
    },
    {
      image: fluxMediaImage,
      category: 'UI Design Project',
      title: 'Flux Media Player',
      description: 'Flux MediaPlay is a futuristic local video and audio player designed for a seamless and modern media experience.',
      tags: ['Figma', 'Prototyping']
    }
  ];

  return (
    <div id="works" className="relative py-20 px-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Background gradient continues */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f1729] via-[#0a0a1a] to-black -z-10" />

      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs text-blue-400 font-medium tracking-[0.3em] uppercase mb-3">PORTFOLIO</p>
          <h2 className="text-5xl md:text-6xl font-bold text-white">Selected Works</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}