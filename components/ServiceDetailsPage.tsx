'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, XCircle } from 'lucide-react' // Icons for included/excluded tasks

// Data structure for Residential Service Details (copied from previous FAQ)
const residentialServiceDetails = {
  standard: {
    label: "Standard",
    areas: [
      {
        name: "Kitchen",
        tasks: [
          { description: "Wipe Fridge (exterior)", included: true },
          { description: "Clean Countertops", included: true },
          { description: "Wipe Appliances (exterior)", included: true },
          { description: "Clean Sink", included: true },
          { description: "Clean Stove (surface)", included: true },
          { description: "Clean Stainless Steel (exterior)", included: false },
          { description: "Wipe Oven (exterior)", included: false },
          { description: "Microwave (inside)", included: true },
          { description: "Cabinets (inside)", included: false },
          { description: "Drawers (inside)", included: false },
        ],
      },
      {
        name: "Bathrooms",
        tasks: [
          { description: "Clean Countertops", included: true },
          { description: "Scrub Toilets", included: true },
          { description: "Clean Sink", included: true },
          { description: "Rinse & Wipe Tub", included: true },
          { description: "Rinse & Wipe Shower", included: true },
          { description: "Scrub Tub/Shower (light)", included: false },
          { description: "Buff Mirror & Chrome", included: true },
          { description: "Cabinets (inside)", included: false },
        ],
      },
      {
        name: "All areas",
        tasks: [
          { description: "Empty Bins", included: true },
          { description: "Vacuum & Mop", included: true },
          { description: "Dust All Surfaces", included: true },
          { description: "Clean Baseboards", included: false },
          { description: "Light Switches", included: false },
          { description: "Window Ledges", included: false },
          { description: "Dust & Wipe Doors", included: false },
        ],
      },
      {
        name: "Bedrooms",
        tasks: [
          { description: "Quick De-clutter", included: true },
          { description: "Make Beds", included: true },
          { description: "Dust All Surfaces", included: true },
          { description: "Wipe Tables", included: true },
          { description: "Clean Cabinets (inside)", included: false },
          { description: "Change Sheets (request)", included: false },
        ],
      },
    ],
  },
  deep: {
    label: "Deep",
    areas: [
      {
        name: "Kitchen",
        tasks: [
          { description: "Wipe Fridge (exterior & top)", included: true },
          { description: "Clean Countertops", included: true },
          { description: "Wipe Appliances (exterior)", included: true },
          { description: "Clean Sink", included: true },
          { description: "Clean Stove (surface & light grease)", included: true },
          { description: "Clean Stainless Steel (exterior & polish)", included: true },
          { description: "Wipe Oven (exterior & deep degrease)", included: true },
          { description: "Microwave (inside & outside)", included: true },
          { description: "Cabinets (inside & outside)", included: false },
          { description: "Drawers (inside)", included: false },
        ],
      },
      {
        name: "Bathrooms",
        tasks: [
          { description: "Clean Countertops", included: true },
          { description: "Scrub Toilets", included: true },
          { description: "Clean Sink", included: true },
          { description: "Rinse & Wipe Tub", included: true },
          { description: "Rinse & Wipe Shower", included: true },
          { description: "Scrub Tub/Shower (deep clean)", included: true },
          { description: "Buff Mirror & Chrome", included: true },
          { description: "Cabinets (inside)", included: false },
        ],
      },
      {
        name: "All areas",
        tasks: [
          { description: "Empty Bins", included: true },
          { description: "Vacuum & Mop", included: true },
          { description: "Dust All Surfaces", included: true },
          { description: "Clean Baseboards", included: true },
          { description: "Light Switches & Doorknobs", included: true },
          { description: "Window Ledges (inside)", included: true },
          { description: "Dust & Wipe Doors", included: true },
          { description: "Dust Blinds (surface)", included: true },
          { description: "Clean Wall Marks (spot clean)", included: true },
        ],
      },
      {
        name: "Bedrooms",
        tasks: [
          { description: "Quick De-clutter", included: true },
          { description: "Make Beds", included: true },
          { description: "Dust All Surfaces", included: true },
          { description: "Wipe Tables", included: true },
          { description: "Clean Cabinets (inside)", included: false },
          { description: "Change Sheets (request)", included: false },
          { description: "Dust Ceiling Fans", included: true },
        ],
      },
    ],
  },
  moveInOut: {
    label: "Move In/Out",
    areas: [
      {
        name: "Kitchen",
        tasks: [
          { description: "Wipe Fridge (inside & out)", included: true },
          { description: "Clean Countertops", included: true },
          { description: "Wipe Appliances (inside & out)", included: true },
          { description: "Clean Sink", included: true },
          { description: "Clean Stove (inside & out)", included: true },
          { description: "Clean Stainless Steel (exterior & polish)", included: true },
          { description: "Wipe Oven (inside & out, deep clean)", included: true },
          { description: "Microwave (inside & out)", included: true },
          { description: "Cabinets & Drawers (inside & out, empty)", included: true },
          { description: "Wipe Pantry (empty)", included: true },
        ],
      },
      {
        name: "Bathrooms",
        tasks: [
          { description: "Clean Countertops", included: true },
          { description: "Scrub Toilets", included: true },
          { description: "Clean Sink", included: true },
          { description: "Rinse & Wipe Tub", included: true },
          { description: "Rinse & Wipe Shower", included: true },
          { description: "Scrub Tub/Shower (deep clean)", included: true },
          { description: "Buff Mirror & Chrome", included: true },
          { description: "Cabinets (inside & out)", included: true },
        ],
      },
      {
        name: "All areas",
        tasks: [
          { description: "Empty Bins", included: true },
          { description: "Vacuum & Mop", included: true },
          { description: "Dust All Surfaces", included: true },
          { description: "Clean Baseboards", included: true },
          { description: "Light Switches & Doorknobs", included: true },
          { description: "Window Ledges (inside & outside accessible)", included: true },
          { description: "Dust & Wipe Doors (all sides)", included: true },
          { description: "Dust Blinds (thorough)", included: true },
          { description: "Clean Wall Marks (spot clean)", included: true },
          { description: "Dust & Wipe Built-in Shelves", included: true },
          { description: "Clean Inside Closets (empty)", included: true },
        ],
      },
      {
        name: "Bedrooms",
        tasks: [
          { description: "Quick De-clutter", included: true },
          { description: "Make Beds", included: false },
          { description: "Dust All Surfaces", included: true },
          { description: "Wipe Tables", included: true },
          { description: "Clean Cabinets (inside & out, empty)", included: true },
          { description: "Change Sheets", included: false },
          { description: "Dust Ceiling Fans", included: true },
          { description: "Clean Inside Closets (empty)", included: true },
        ],
      },
    ],
  },
};

// Data structure for Commercial Service Details
const commercialServiceDetails = {
  regular: {
    label: "Regular Office Cleaning",
    areas: [
      {
        name: "Office Spaces",
        tasks: [
          { description: "Dusting all accessible surfaces", included: true },
          { description: "Wiping down desks and tables", included: true },
          { description: "Emptying trash bins and replacing liners", included: true },
          { description: "Vacuuming carpets and mopping hard floors", included: true },
          { description: "Spot cleaning walls and light switches", included: true },
          { description: "Cleaning interior glass doors", included: true },
          { description: "Disinfecting high-touch areas (door handles, phones)", included: true },
          { description: "Cleaning computer screens (optional)", included: false },
        ],
      },
      {
        name: "Restrooms",
        tasks: [
          { description: "Disinfecting and cleaning toilets and urinals", included: true },
          { description: "Wiping and sanitizing sinks and countertops", included: true },
          { description: "Cleaning and polishing mirrors", included: true },
          { description: "Refilling soap and paper products (client provides supplies)", included: true },
          { description: "Mopping floors", included: true },
          { description: "Cleaning partitions and walls (spot clean)", included: true },
        ],
      },
      {
        name: "Breakrooms / Kitchenettes",
        tasks: [
          { description: "Wiping down countertops and sinks", included: true },
          { description: "Cleaning exterior of appliances (microwave, fridge)", included: true },
          { description: "Emptying trash bins", included: true },
          { description: "Mopping floors", included: true },
          { description: "Cleaning inside of microwave", included: true },
          { description: "Cleaning inside of fridge (upon request, extra charge)", included: false },
        ],
      },
      {
        name: "Common Areas / Lobbies",
        tasks: [
          { description: "Dusting furniture and fixtures", included: true },
          { description: "Vacuuming/mopping floors", included: true },
          { description: "Wiping down reception desks", included: true },
          { description: "Polishing entry glass", included: true },
          { description: "Cleaning wall décor and art (light dust)", included: true },
          { description: "Window cleaning (full interior/exterior)", included: false },
        ],
      },
    ],
  },
  deep: {
    label: "Deep Commercial Cleaning",
    areas: [
      {
        name: "Office Spaces",
        tasks: [
          { description: "Extensive dusting of all surfaces, including high-up areas", included: true },
          { description: "Wiping down desks, tables, and chair bases", included: true },
          { description: "Emptying trash bins and replacing liners", included: true },
          { description: "Thorough vacuuming of all carpets and mopping hard floors", included: true },
          { description: "Detailed spot cleaning of walls, light switches, and door frames", included: true },
          { description: "Cleaning interior and exterior glass doors", included: true },
          { description: "Full disinfection of all high-touch areas", included: true },
          { description: "Cleaning and conditioning of office chairs/upholstery", included: true },
          { description: "Deep cleaning of blinds and window treatments", included: true },
        ],
      },
      {
        name: "Restrooms",
        tasks: [
          { description: "Deep disinfection and descaling of toilets and urinals", included: true },
          { description: "Thorough cleaning and sanitizing of sinks, countertops, and fixtures", included: true },
          { description: "Cleaning and polishing mirrors to a streak-free finish", included: true },
          { description: "Refilling all dispensers (soap, paper towels, toilet paper)", included: true },
          { description: "Scrubbing and disinfecting floors and grout lines", included: true },
          { description: "Full wiping and disinfection of partitions and walls", included: true },
          { description: "Venting and air freshener maintenance", included: true },
        ],
      },
      {
        name: "Breakrooms / Kitchenettes",
        tasks: [
          { description: "Thorough wiping down of all countertops, sinks, and backsplashes", included: true },
          { description: "Deep cleaning of exterior and interior of appliances (microwave, fridge, toaster)", included: true },
          { description: "Emptying and sanitizing trash bins", included: true },
          { description: "Scrubbing and disinfecting floors and grout", included: true },
          { description: "Degreasing stovetops and range hoods", included: true },
          { description: "Cleaning inside of cabinets and drawers (empty)", included: true },
        ],
      },
      {
        name: "Common Areas / Lobbies",
        tasks: [
          { description: "Thorough dusting of all furniture, fixtures, and decor", included: true },
          { description: "Deep vacuuming/mopping of all floor types, including edges and corners", included: true },
          { description: "Wiping down and sanitizing all reception desks and communal tables", included: true },
          { description: "Polishing all entry glass and high-traffic glass surfaces", included: true },
          { description: "Detailed cleaning of wall décor, art, and light fixtures", included: true },
          { description: "Spot cleaning walls and high-traffic touchpoints", included: true },
          { description: "Disinfecting all seating areas", included: true },
        ],
      },
    ],
  },
};


export default function ServiceDetailsPage() {
  const [activeMainTab, setActiveMainTab] = React.useState<"residential" | "commercial">("residential");
  const [activeResidentialSubTab, setActiveResidentialSubTab] = React.useState<"standard" | "deep" | "moveInOut">("standard");
  const [activeCommercialSubTab, setActiveCommercialSubTab] = React.useState<"regular" | "deep">("regular");


  const currentResidentialService = residentialServiceDetails[activeResidentialSubTab];
  const currentCommercialService = commercialServiceDetails[activeCommercialSubTab];

  const renderServiceCards = (service: typeof residentialServiceDetails.standard | typeof commercialServiceDetails.regular) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {service.areas.map((area, areaIndex) => (
        <Card key={areaIndex} className="p-4 rounded-lg shadow-md bg-white dark:bg-gray-800 flex flex-col items-center text-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 border-b-2 border-blue-500 pb-2 w-full">
            {area.name}
          </h3>
          <ul className="space-y-2 list-none p-0 w-full">
            {area.tasks.map((task, taskIndex) => (
              <li key={taskIndex} className="flex items-center text-base">
                {task.included ? (
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" />
                )}
                <span className={`${task.included ? 'text-gray-700 dark:text-gray-300' : 'text-gray-500 dark:text-gray-400 line-through'}`}>
                  {task.description}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-6xl shadow-lg rounded-xl">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-5xl font-extrabold text-blue-700 dark:text-blue-300">
            Our Cleaning Service Details ✨
          </CardTitle>
          <CardDescription className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Find out exactly what's included in each of our residential and commercial cleaning packages.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Main Service Type Tabs (Residential/Commercial) */}
          <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-6 mb-8">
            <button
              onClick={() => setActiveMainTab("residential")}
              className={`
                px-8 py-4 rounded-full text-xl font-bold
                transition-all duration-300 ease-in-out
                ${activeMainTab === 'residential'
                  ? 'bg-blue-600 text-white shadow-xl transform scale-105'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                }
              `}
            >
              Residential Cleaning
            </button>
            <button
              onClick={() => setActiveMainTab("commercial")}
              className={`
                px-8 py-4 rounded-full text-xl font-bold
                transition-all duration-300 ease-in-out
                ${activeMainTab === 'commercial'
                  ? 'bg-blue-600 text-white shadow-xl transform scale-105'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                }
              `}
            >
              Commercial Cleaning
            </button>
          </div>

          <Separator className="my-8" />

          {activeMainTab === "residential" && (
            <div className="animate-fade-in space-y-6">
              <h3 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-4">Residential Packages</h3>
              {/* Residential Sub-Tabs */}
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 mb-8">
                {Object.entries(residentialServiceDetails).map(([key, service]) => (
                  <button
                    key={key}
                    onClick={() => setActiveResidentialSubTab(key as typeof activeResidentialSubTab)}
                    className={`
                      px-6 py-3 rounded-full text-lg font-semibold
                      transition-all duration-300 ease-in-out
                      ${activeResidentialSubTab === key
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                      }
                    `}
                  >
                    {service.label}
                  </button>
                ))}
              </div>
              {renderServiceCards(currentResidentialService)}
            </div>
          )}

          {activeMainTab === "commercial" && (
            <div className="animate-fade-in space-y-6">
              <h3 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-4">Commercial Packages</h3>
              {/* Commercial Sub-Tabs */}
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 mb-8">
                {Object.entries(commercialServiceDetails).map(([key, service]) => (
                  <button
                    key={key}
                    onClick={() => setActiveCommercialSubTab(key as typeof activeCommercialSubTab)}
                    className={`
                      px-6 py-3 rounded-full text-lg font-semibold
                      transition-all duration-300 ease-in-out
                      ${activeCommercialSubTab === key
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                      }
                    `}
                  >
                    {service.label}
                  </button>
                ))}
              </div>
              {renderServiceCards(currentCommercialService)}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Basic Fade-in Animation CSS */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
