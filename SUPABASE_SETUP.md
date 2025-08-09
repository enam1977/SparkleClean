# Supabase Database Setup Guide

Follow these steps to set up your Supabase database for the SparkleClean admin panel.

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Choose your organization
5. Enter project details:
   - **Name**: `sparkle-clean-db` (or any name you prefer)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose the closest region to your users
6. Click "Create new project"
7. Wait for the project to be created (this takes 1-2 minutes)

## Step 2: Get Your Environment Variables

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (starts with `https://`)
   - **anon public** key (starts with `eyJ`)

## Step 3: Configure Environment Variables

1. In your project root, create a `.env.local` file (if it doesn't exist)
2. Add these lines, replacing with your actual values:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
\`\`\`

3. Save the file
4. Restart your development server (`npm run dev` or `yarn dev`)

## Step 4: Create Database Tables

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `scripts/01-create-tables.sql`
4. Paste it into the SQL editor
5. Click **Run** (bottom right)
6. Wait for the query to complete successfully

## Step 5: Seed Default Data

1. Still in the **SQL Editor**, click **New Query** again
2. Copy the entire contents of `scripts/02-seed-default-data.sql`
3. Paste it into the SQL editor
4. Click **Run**
5. Wait for the query to complete successfully

## Step 6: Verify Setup

1. Go to **Table Editor** in your Supabase dashboard
2. You should see these tables:
   - `managers` (with 4 default managers)
   - `cleaners` (with 6 default cleaners)
   - `promotions` (with 4 default promotions)
   - `bookings` (empty initially)
   - `pricing_settings` (with default pricing)
   - `notification_settings` (with default settings)

## Step 7: Test the Admin Panel

1. Go to your website: `http://localhost:3000/admin`
2. Enter the admin password: `SparkleAdmin2024!`
3. You should see a green "Database Connected" message
4. Try adding a new manager or cleaner to test functionality

## Troubleshooting

### "Database not configured" error
- Check that your `.env.local` file has the correct environment variables
- Restart your development server after adding environment variables

### "Table does not exist" error
- Make sure you ran the `01-create-tables.sql` script successfully
- Check the SQL Editor for any error messages

### "Permission denied" errors
- Your anon key should have the correct permissions
- Try regenerating the anon key in Supabase Settings → API

### Connection timeout
- Check your internet connection
- Verify the Supabase project URL is correct
- Make sure your Supabase project is active (not paused)

## Security Notes

- Never commit your `.env.local` file to version control
- The anon key is safe to use in client-side code
- For production, consider setting up Row Level Security (RLS) policies
- Change the default admin password by setting `NEXT_PUBLIC_ADMIN_PASSWORD` in your environment variables

## Production Deployment

When deploying to production (Vercel, Netlify, etc.):

1. Add the same environment variables to your hosting platform
2. Make sure your Supabase project is on a paid plan if needed
3. Consider setting up custom domain for your Supabase project
4. Enable and configure Row Level Security for better security

## Need Help?

If you encounter issues:

1. Check the browser console for error messages
2. Check the Supabase logs in your dashboard
3. Verify all environment variables are set correctly
4. Make sure both SQL scripts ran without errors

The admin panel should work perfectly once the database is properly set up!
