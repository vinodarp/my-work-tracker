import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://iwaplyeyjoddghdqxbru.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3YXBseWV5am9kZGdoZHF4YnJ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzNDQ4NjMsImV4cCI6MjA5MTkyMDg2M30.GbzSdncfSaOo11TSexAdWe1hIZH1vWbNCDXkggVPVp0";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);