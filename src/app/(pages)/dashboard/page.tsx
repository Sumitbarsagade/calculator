"use client";
import React, { useState, useEffect, useRef } from 'react';
// app/dashboard/page.jsx
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";

export default function Page() {

   const session = await getServerSession(authOptions);

  if (!session) {
    return <p>You must be logged in to view this page.</p>;
  }
  
  const [pageScroll, setPageScroll] = useState(true);
  const tickingRef = useRef(false);
  
  const handleScroll = () => {
    // Calculate initial positions
    const navbarHeight = 70; // Height of navbar
    
    // Threshold where elements should become fixed
    const fixedThreshold = navbarHeight;
    
    // Handle scroll events
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop >= fixedThreshold) {
      // Make both navbar and sidebar fixed
      setPageScroll(false);
    } else {
      // Keep both elements in their moving state 
      setPageScroll(true);
    }
  };

  const requestTick = () => {
    if (!tickingRef.current) {
      requestAnimationFrame(() => {
        handleScroll();
        tickingRef.current = false;
      });
      tickingRef.current = true;
    }
  };

  const onScroll = () => {
    requestTick();
  };

  useEffect(() => {
    // Add scroll event listener when component mounts
    window.addEventListener('scroll', onScroll);
    
    // Initialize scroll position
    handleScroll();
    
    // Cleanup event listener when component unmounts
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div className="relative max-h-max color-black bg-gray-100">
      

      {/* Taskbar/Sidebar */}
      <div 
        id="sidebar"
        className={` z-40 ${
          pageScroll 
            ? 'bg-gray-200 font-black w-[15%] rounded-lg shadow-md sticky top-0 h-[calc(100vh-64px)] left-0' 
            : 'bg-gray-200 font-black w-[15%] rounded-lg shadow-md fixed top-0 h-lvh left-0'
        }`}
      >
        <div className="p-4">
          <h2 className='text-xl font-semibold mb-4'>Taskbar</h2>
          <p className="mb-4">Taskbar content will be displayed here.</p>
          <ul className='list-disc pl-5 space-y-2'>
            <li>Task 1</li>
            <li>Task 2</li>
            <li>Task 3</li>
            <li>Task 4</li>
            <li>Task 5</li>
            <li>Task 6</li>
          </ul>
        </div>
      </div>

      {/* Dashboard */}
      <div className='bg-red-200  p-4 rounded-lg shadow-md min-h-[400vh] w-[80%] absolute top-0 left-[18%]'>
        <h2 className='text-xl font-semibold mb-4'>Dashboard</h2>
        <p className="mb-4">Dashboard content will be displayed here.</p>
        
        {/* Demo content to show scroll behavior */}
        <div className="space-y-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Section 1</h3>
            <p>This is some content to demonstrate the scrolling behavior. Scroll down to see how the sidebar moves with the page initially.</p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Section 2</h3>
            <p>When you scroll past the navbar height threshold, the sidebar will become fixed at the top of the viewport.</p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Section 3</h3>
            <p>Continue scrolling to see the sidebar remain fixed in position while the main content scrolls.</p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Current State</h3>
            <p className="font-semibold">
              Sidebar is currently: {pageScroll ? 'Moving with scroll' : 'Fixed at top'}
            </p>
          </div>
          
          {/* Additional content for scrolling */}
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="bg-white  p-4 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">Content Block {i + 1}</h3>
              <p>This is additional content to demonstrate the scroll behavior. The sidebar should remain accessible while scrolling through this content.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}