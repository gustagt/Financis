import { AppState } from "react-native"
import "react-native-url-polyfill/auto"
import { createClient } from "@supabase/supabase-js"


const supabaseUrl = "https://rhnycavjaxbkgwephlgp.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJobnljYXZqYXhia2d3ZXBobGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQyMzAxMDMsImV4cCI6MjA1OTgwNjEwM30.aW8J8BmSWiU2j7ZDQrvFwylxwPr_OOfVv8zxJc9SqPs"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)



AppState.addEventListener("change", (state) => {
  if (state === "active") {
    supabase.auth.startAutoRefresh()
  } else {
    supabase.auth.stopAutoRefresh()
  }
})
