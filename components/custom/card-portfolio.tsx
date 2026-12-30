import { Globe } from "lucide-react";
import { Card, CardFooter, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { ProjectModalContent } from "./project-modal-content";
import Link from "next/link";

export default function PortfolioCard({
  title = "App",
  description = "Description.",
  stack = ["Next js"],
  Image,
  // project,
}: {
  title: string;
  description: string;
  stack: string[];
  Image: React.ReactNode;
}) {
  return (
    <Card className="flex flex-col h-96 p-0 gap-0 border-zinc-800 border-2">
      <CardHeader className="bg-gray-300 h-1/2 flex flex-col items-center justify-center">
        {Image || <Globe className="text-blue-400 size-14" />}
      </CardHeader>
      <CardFooter className="h-1/2 m-0 flex flex-col">
        <h3 className="text-lg font-semibold text-slate-900">{title} </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
          {description}
        </p>
        <ul className="my-4 flex flex-wrap gap-1.5 text-xs font-medium text-slate-700">
          {stack &&
            stack.map((item) => (
              <li key={item} className="rounded-md bg-slate-200 px-2.5 py-1">
                {item}
              </li>
            ))}
        </ul>
        <Link href={"https://thera-desk.vercel.app/dashboard"} target="_blank">Click to Open the App</Link>
        <Dialog>
          {/* <DialogTrigger
            render={<Button className="w-full bg-cyan-600">Details</Button>}
          ></DialogTrigger> */}
          <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto p-6 sm:p-8">
            <DialogHeader>
              <DialogTitle className="text-lg">Project Details</DialogTitle>
            </DialogHeader>

            {/* <ProjectModalContent project={project} /> */}
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
