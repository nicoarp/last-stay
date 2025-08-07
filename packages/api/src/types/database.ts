// Temporary database types until we generate them from Supabase
// In production, these would be auto-generated

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          role: 'traveler' | 'provider';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          role: 'traveler' | 'provider';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          role?: 'traveler' | 'provider';
          updated_at?: string;
        };
      };
      providers: {
        Row: {
          id: string;
          user_id: string;
          business_name: string;
          business_type: 'hotel' | 'hostel' | 'residence';
          phone: string | null;
          address: string | null;
          city: string;
          country: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          business_name: string;
          business_type: 'hotel' | 'hostel' | 'residence';
          phone?: string | null;
          address?: string | null;
          city: string;
          country: string;
          created_at?: string;
        };
        Update: {
          business_name?: string;
          business_type?: 'hotel' | 'hostel' | 'residence';
          phone?: string | null;
          address?: string | null;
          city?: string;
          country?: string;
        };
      };
      offers: {
        Row: {
          id: string;
          provider_id: string;
          title: string;
          description: string | null;
          original_price: number;
          discounted_price: number;
          discount_percentage: number;
          room_type: string;
          available_rooms: number;
          amenities: string[];
          image_url: string | null;
          check_in_date: string;
          expires_at: string;
          status: 'active' | 'expired' | 'sold_out' | 'cancelled';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          provider_id: string;
          title: string;
          description?: string | null;
          original_price: number;
          discounted_price: number;
          room_type: string;
          available_rooms?: number;
          amenities?: string[];
          image_url?: string | null;
          check_in_date: string;
          expires_at: string;
          status?: 'active' | 'expired' | 'sold_out' | 'cancelled';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          description?: string | null;
          available_rooms?: number;
          status?: 'active' | 'expired' | 'sold_out' | 'cancelled';
          updated_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          offer_id: string;
          user_id: string;
          status: 'pending' | 'confirmed' | 'cancelled';
          guests: number;
          total_price: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          offer_id: string;
          user_id: string;
          status?: 'pending' | 'confirmed' | 'cancelled';
          guests?: number;
          total_price: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          status?: 'pending' | 'confirmed' | 'cancelled';
          guests?: number;
          updated_at?: string;
        };
      };
    };
  };
}