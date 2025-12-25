import { createClient } from '@supabase/supabase-js';

// -----------------------------------------------------------------------------
// CONFIGURATION: UPDATE THESE VALUES
// Get these from your Supabase Dashboard -> Project Settings -> API
// -----------------------------------------------------------------------------
const SUPABASE_URL = 'https://anooxcjsrtspgsskytns.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFub294Y2pzcnRzcGdzc2t5dG5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY2NjQ4MDMsImV4cCI6MjA4MjI0MDgwM30.tii73E2116w9QhNZL06eroYktPQSCcGojdttAmokBsw';

if (SUPABASE_URL.includes('YOUR_PROJECT_ID')) {
  console.error('⚠️ Supabase credentials are missing! Please update services/supabase.ts');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
