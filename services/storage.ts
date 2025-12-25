import { Listing } from '../types';
import { supabase } from './supabase';

const TABLE_NAME = 'listings';

const INITIAL_DATA: Omit<Listing, 'id'>[] = [
    { username: 'wumpus', platform: 'Discord', type: 'username', price: 5000, oge: true, description: "The iconic mascot of Discord." },
    { username: 'gamer', platform: 'Discord', type: 'username', price: 12000, oge: true, description: "The ultimate identity for gaming enthusiasts." },
    { username: 'dev', platform: 'Discord', type: 'username', price: 8500, oge: false, description: "Perfect for software engineers." },
];

export const storageService = {
  // Read
  getListings: async (): Promise<Listing[]> => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .order('price', { ascending: false });

    if (error) {
      console.error('Error fetching listings:', error.message);
      return [];
    }
    return (data as Listing[]) || [];
  },

  // Write (Create)
  addListing: async (listing: Omit<Listing, 'id'>): Promise<Listing[]> => {
    const { error } = await supabase
      .from(TABLE_NAME)
      .insert([listing]);

    if (error) {
      console.error('Supabase Error:', error);
      // Wrap in a real Error object so UI displays the message, not [object Object]
      throw new Error(error.message);
    }
    
    // Return updated list
    return storageService.getListings();
  },

  // Write (Delete)
  deleteListing: async (id: string): Promise<Listing[]> => {
    const { error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase Error:', error);
      throw new Error(error.message);
    }

    return storageService.getListings();
  },

  // Reset (Admin Utility)
  reset: async (): Promise<Listing[]> => {
    // 1. Delete all rows
    const { error: deleteError } = await supabase
        .from(TABLE_NAME)
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Hack to delete all since we need a where clause usually

    if (deleteError) {
        console.error('Error clearing table:', deleteError.message);
        throw new Error(deleteError.message);
    }

    // 2. Insert Seed Data
    const { error: insertError } = await supabase
        .from(TABLE_NAME)
        .insert(INITIAL_DATA);

    if (insertError) {
        console.error('Error seeding data:', insertError.message);
        throw new Error(insertError.message);
    }

    return storageService.getListings();
  },

  // Real-time Subscription
  subscribe: (callback: () => void) => {
      const channel = supabase
        .channel('public:listings')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: TABLE_NAME },
          (payload) => {
            console.log('Change received!', payload);
            callback();
          }
        )
        .subscribe();

      return () => {
          supabase.removeChannel(channel);
      };
  }
};