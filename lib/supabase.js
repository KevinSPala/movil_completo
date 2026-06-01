import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'
import { Platform } from 'react-native'
import 'react-native-url-polyfill/auto'

const supabaseUrl = 'https://wfowchqcyjwgghxkaled.supabase.co'
const supabaseAnonKey = 'sb_publishable_0aI9kg0qzuVpFOMkOXegAA_eXxnSwTS'

const storage = Platform.OS === 'web'
  ? undefined
  : AsyncStorage

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})