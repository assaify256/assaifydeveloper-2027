
// import Image from "next/image";
// import {
//   ArrowUpRight,
//   CheckCircle2,
// } from "lucide-react";

// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Separator } from "@/components/ui/separator";

// interface ProjectModalContentProps {
//   project: {
//     title: string;
//     category: string;
//     description: string;
//     overview: string;
//     status: string;
//     technologies: string[];
//     features: string[];
//     screenshots: {
//       src: string;
//       alt: string;
//       caption: string;
//     }[];
//     liveUrl?: string;
//     githubUrl?: string;
//   };
// }

// export function ProjectModalContent({
//   project,
// }: ProjectModalContentProps) {
//   const screenshot = project.screenshots[0];

//   return (
//     <div className="grid gap-6 overflow-y-auto px-1 md:grid-cols-[1.15fr_0.85fr]">

//       {/* Screenshot Gallery */}
//       <section className="min-w-0 space-y-3">
//         <div className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-muted">
//           {screenshot && (
//             <Image
//               src={screenshot.src}
//               alt={screenshot.alt}
//               fill
//               sizes="(max-width: 768px) 100vw, 650px"
//               className="object-cover object-top"
//             />
//           )}

//           <Badge className="absolute bottom-3 right-3">
//             Preview
//           </Badge>
//         </div>

//         {/* Screenshot Thumbnails */}
//         <div className="grid grid-cols-3 gap-3">
//           {project.screenshots.slice(0, 3).map((image) => (
//             <div
//               key={image.src}
//               className="relative aspect-[16/10] overflow-hidden rounded-lg border bg-muted"
//             >
//               <Image
//                 src={image.src}
//                 alt={image.alt}
//                 fill
//                 sizes="150px"
//                 className="object-cover object-top"
//               />
//             </div>
//           ))}
//         </div>

//         {screenshot && (
//           <p className="text-xs text-muted-foreground">
//             {screenshot.caption}
//           </p>
//         )}
//       </section>

//       {/* Project Information */}
//       <section className="flex flex-col gap-6">
//         <div className="space-y-3">
//           <div className="flex items-center gap-2">
//             <Badge variant="outline">
//               {project.category}
//             </Badge>

//             <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
//               <span className="h-2 w-2 rounded-full bg-green-500" />
//               {project.status}
//             </span>
//           </div>

//           <h2 className="text-2xl font-semibold tracking-tight">
//             {project.title}
//           </h2>

//           <p className="text-sm leading-relaxed text-muted-foreground">
//             {project.description}
//           </p>
//         </div>

//         <Separator />

//         {/* Overview */}
//         <div className="space-y-2">
//           <h3 className="text-sm font-semibold">
//             Overview
//           </h3>

//           <p className="text-sm leading-relaxed text-muted-foreground">
//             {project.overview}
//           </p>
//         </div>

//         {/* Features */}
//         <div className="space-y-3">
//           <h3 className="text-sm font-semibold">
//             Key Features
//           </h3>

//           <ul className="space-y-2.5">
//             {project.features.map((feature) => (
//               <li
//                 key={feature}
//                 className="flex items-start gap-2.5 text-sm text-muted-foreground"
//               >
//                 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
//                 {feature}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Technologies */}
//         <div className="space-y-3">
//           <h3 className="text-sm font-semibold">
//             Technology Stack
//           </h3>

//           <div className="flex flex-wrap gap-2">
//             {project.technologies.map((tech) => (
//               <Badge
//                 key={tech}
//                 variant="secondary"
//                 className="font-normal"
//               >
//                 {tech}
//               </Badge>
//             ))}
//           </div>
//         </div>

//         <Separator />

//         {/* Actions */}
//         <div className="flex flex-wrap gap-2">
//           {project.liveUrl && (
//             <Button asChild>
//               <a
//                 href={project.liveUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Live Preview
//                 <ArrowUpRight className="ml-2 h-4 w-4" />
//               </a>
//             </Button>
//           )}

//           {project.githubUrl && (
//             <Button variant="outline" asChild>
//               <a
//                 href={project.githubUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <Github className="mr-2 h-4 w-4" />
//                 Source Code
//               </a>
//             </Button>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// }
