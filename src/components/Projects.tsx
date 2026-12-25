import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  linkType: 'github' | 'linkedin' | 'none';
}

const projects: Project[] = [
  {
    title: 'AI Customer Support Platform (pre-launch)',
    description: 'A platform where businesses connect their own channels and documents, customise how their chatbot behaves and what tone it answers in, and let it reply to customers automatically. Multi-tenant workspaces, Instagram integration through the official API, website widget and WordPress plugin, and retrieval over each workspace\'s own knowledge base.',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Instagram API', 'RAG', 'Webhooks'],
    linkType: 'none'
  },
  {
    title: 'Chimzy E-Commerce Platform',
    description: 'A remote e-commerce platform where I led the backend and product work and managed a cross-functional team. NestJS backend with PostgreSQL, Elasticsearch search for products and shops, Redis caching, MinIO file storage, and Prometheus/Grafana monitoring.',
    technologies: ['NestJS', 'PostgreSQL', 'Elasticsearch', 'Redis', 'OAuth2', 'Prometheus', 'Grafana', 'Docker'],
    link: 'https://www.linkedin.com/company/110387271/',
    linkType: 'linkedin'
  },
  {
    title: 'Part Software Group - API Gateway',
    description: 'Designed and developed an API gateway tightly integrated with PartFramework, implementing schema-driven data validation, multi-protocol routing (HTTP/1.1, HTTP/2, gRPC, WebSockets), observability, load balancing, and an AI-powered support bot with LangChain and RAG workflow.',
    technologies: ['API Gateway', 'Node.js', 'LangChain', 'RAG', 'gRPC', 'CI/CD'],
    link: 'https://www.linkedin.com/company/14048794/',
    linkType: 'linkedin'
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">Projects</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-600 hover:text-cyan-700 transition-colors"
                    aria-label={`View ${project.title}`}
                  >
                    {project.linkType === 'github' ? <Github size={24} /> : <ExternalLink size={24} />}
                  </a>
                )}
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded text-sm border border-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
