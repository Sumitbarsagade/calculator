import React from 'react'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './ui/resizable';
import { Vortex } from "./ui/vortex";
import Link from 'next/link';
import { Cards } from './cardcom';
import { HoverEffect } from './ui/card-hover-effect';
import { TypewriterEffectDemo } from './typeeffect';



export const projects = [
  {
    title: "Manage Money",
    image:"expenseTracking.png",
    description:
      "Keep track of your expenses and budget effectively.",
    link: "#",
  },
  {
    title: "Track Fitness Goals",
    image:"fitnessTracking.png",
    description:
      "Monitor your fitness goals and track your progress.",
    link: "#",
  },
  {
    title: "Add Tasks",
    image:"taskMonitoring.png",
    description:
      "Create and organize your tasks efficently.",
    link: "#",
  },
  {
    title: "Set Reminders",
    image:"setReminders.png",
    description:
      "Never forget important tasks with reminders.",
    link: "#",
  },
  // {
  //   title: "Amazon",
  //   description:
  //     "A multinational technology company focusing on e-commerce, cloud computing, digital streaming, and artificial intelligence.",
  //   link: "https://amazon.com",
  // },
  // {
  //   title: "Microsoft",
  //   description:
  //     "A multinational technology company that develops, manufactures, licenses, supports, and sells computer software, consumer electronics, personal computers, and related services.",
  //   link: "https://microsoft.com",
  // },
];

function Hero() {
  return (
    <>
      <div className='w-full'>

      <div className="flex flex-col">
      <div className="max-w-5xl mx-auto px-8">
      <HoverEffect items={projects} />
    </div>
      </div>
    

    </div>

    <div className="flex flex-col items-center justify-center h-[40rem] ">
     <TypewriterEffectDemo/>
    </div>
    
    
    </>
  
  )
}

export default Hero
