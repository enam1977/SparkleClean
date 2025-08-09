import { supabase, isSupabaseConfigured } from "./supabase"

export async function verifyDatabaseConnection() {
  console.log("🔍 Verifying database connection...")

  // Check if environment variables are set
  if (!isSupabaseConfigured()) {
    console.error("❌ Supabase environment variables not configured")
    console.log("Please set:")
    console.log("- NEXT_PUBLIC_SUPABASE_URL")
    console.log("- NEXT_PUBLIC_SUPABASE_ANON_KEY")
    return false
  }

  console.log("✅ Environment variables configured")

  try {
    // Test basic connection
    const { data, error } = await supabase.from("managers").select("count").limit(1)

    if (error) {
      if (error.code === "PGRST116") {
        console.error("❌ Tables do not exist")
        console.log("Please run the SQL scripts in your Supabase dashboard:")
        console.log("1. scripts/01-create-tables.sql")
        console.log("2. scripts/02-seed-default-data.sql")
        return false
      } else {
        console.error("❌ Database connection error:", error.message)
        return false
      }
    }

    console.log("✅ Database connection successful")

    // Test each table
    const tables = ["managers", "cleaners", "promotions", "bookings", "pricing_settings", "notification_settings"]

    for (const table of tables) {
      try {
        const { error: tableError } = await supabase.from(table).select("count").limit(1)

        if (tableError) {
          console.error(`❌ Table '${table}' error:`, tableError.message)
        } else {
          console.log(`✅ Table '${table}' accessible`)
        }
      } catch (err) {
        console.error(`❌ Table '${table}' check failed:`, err)
      }
    }

    return true
  } catch (error: any) {
    console.error("❌ Database verification failed:", error.message)
    return false
  }
}

// Run verification if this file is executed directly
if (typeof window === "undefined" && require.main === module) {
  verifyDatabaseConnection()
    .then((success) => {
      process.exit(success ? 0 : 1)
    })
    .catch((error) => {
      console.error("Verification script failed:", error)
      process.exit(1)
    })
}
