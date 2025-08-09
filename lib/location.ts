// Location utilities for ZIP code detection and service area checking

export interface ServiceArea {
  name: string
  zipRanges: string[]
  description: string
}

export const SERVICE_AREAS: Record<string, ServiceArea> = {
  houston: {
    name: "Greater Houston",
    zipRanges: ["770", "771", "772", "773", "774", "775", "776", "777"],
    description: "Houston, TX and surrounding areas"
  },
  dallas: {
    name: "Dallas-Fort Worth", 
    zipRanges: ["750", "751", "752", "753", "754", "755", "756", "760", "761", "762"],
    description: "Dallas, Fort Worth, and DFW Metroplex"
  },
  austin: {
    name: "Austin",
    zipRanges: ["787"],
    description: "Austin, TX and surrounding areas"
  },
  san_antonio: {
    name: "San Antonio",
    zipRanges: ["782"],
    description: "San Antonio, TX and surrounding areas"
  }
}

export function checkServiceArea(zipCode: string): { 
  inServiceArea: boolean
  area?: string
  areaName?: string 
} {
  if (!zipCode || zipCode.length < 3) {
    return { inServiceArea: false }
  }

  const zipPrefix = zipCode.substring(0, 3)
  
  for (const [key, area] of Object.entries(SERVICE_AREAS)) {
    if (area.zipRanges.includes(zipPrefix)) {
      return {
        inServiceArea: true,
        area: key,
        areaName: area.name
      }
    }
  }
  
  return { inServiceArea: false }
}

export async function detectUserZipCode(): Promise<string | null> {
  try {
    // Try to get user's location
    if (typeof window !== "undefined" && 'geolocation' in navigator) {
      return new Promise((resolve) => {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              // Use a geocoding service to convert coordinates to ZIP code
              // For demo purposes, we'll return a sample ZIP code
              // In production, you'd use a service like Google Geocoding API
              const { latitude, longitude } = position.coords
              
              // Mock ZIP code detection based on coordinates
              // Houston area coordinates roughly
              if (latitude > 29.5 && latitude < 30.2 && longitude > -95.8 && longitude < -95.0) {
                resolve("77001")
              }
              // Dallas area coordinates roughly  
              else if (latitude > 32.5 && latitude < 33.2 && longitude > -97.2 && longitude < -96.5) {
                resolve("75201")
              }
              // Austin area coordinates roughly
              else if (latitude > 30.1 && latitude < 30.5 && longitude > -97.9 && longitude < -97.6) {
                resolve("78701")
              }
              // San Antonio area coordinates roughly
              else if (latitude > 29.2 && latitude < 29.7 && longitude > -98.7 && longitude < -98.3) {
                resolve("78201")
              }
              else {
                resolve(null)
              }
            } catch (error) {
              console.error('Error converting coordinates to ZIP:', error)
              resolve(null)
            }
          },
          (error) => {
            console.error('Geolocation error:', error)
            resolve(null)
          },
          {
            timeout: 10000,
            enableHighAccuracy: false
          }
        )
      })
    }
    
    return null
  } catch (error) {
    console.error('Error detecting user ZIP code:', error)
    return null
  }
}

export function getCityFromZipCode(zipCode: string): string {
  const result = checkServiceArea(zipCode)
  return result.areaName || 'Unknown'
}
