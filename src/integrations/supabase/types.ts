export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      competitions: {
        Row: {
          created_at: string
          description: string
          format: string[]
          icon: string
          id: string
          name: string
          published: boolean
          skills: string[]
          slug: string
          sort_order: number
          tagline: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string
          format?: string[]
          icon?: string
          id?: string
          name: string
          published?: boolean
          skills?: string[]
          slug: string
          sort_order?: number
          tagline?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          format?: string[]
          icon?: string
          id?: string
          name?: string
          published?: boolean
          skills?: string[]
          slug?: string
          sort_order?: number
          tagline?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          handled: boolean
          id: string
          message: string
          name: string
          subject: string
        }
        Insert: {
          created_at?: string
          email: string
          handled?: boolean
          id?: string
          message?: string
          name: string
          subject?: string
        }
        Update: {
          created_at?: string
          email?: string
          handled?: boolean
          id?: string
          message?: string
          name?: string
          subject?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          city: string
          competition: string
          competition_label: string
          country: string
          created_at: string
          day: string
          id: string
          month: string
          published: boolean
          slug: string
          sort_order: number
          status: string
          summary: string
          title: string
          updated_at: string
          year: string
        }
        Insert: {
          city?: string
          competition?: string
          competition_label?: string
          country?: string
          created_at?: string
          day?: string
          id?: string
          month?: string
          published?: boolean
          slug: string
          sort_order?: number
          status?: string
          summary?: string
          title: string
          updated_at?: string
          year?: string
        }
        Update: {
          city?: string
          competition?: string
          competition_label?: string
          country?: string
          created_at?: string
          day?: string
          id?: string
          month?: string
          published?: boolean
          slug?: string
          sort_order?: number
          status?: string
          summary?: string
          title?: string
          updated_at?: string
          year?: string
        }
        Relationships: []
      }
      gallery_images: {
        Row: {
          alt_text: string
          caption: string
          created_at: string
          id: string
          image_url: string
          published: boolean
          sort_order: number
        }
        Insert: {
          alt_text?: string
          caption?: string
          created_at?: string
          id?: string
          image_url: string
          published?: boolean
          sort_order?: number
        }
        Update: {
          alt_text?: string
          caption?: string
          created_at?: string
          id?: string
          image_url?: string
          published?: boolean
          sort_order?: number
        }
        Relationships: []
      }
      news: {
        Row: {
          body: string
          category: string
          cover_url: string | null
          created_at: string
          date_label: string
          excerpt: string
          id: string
          published: boolean
          reading_time: string
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        Insert: {
          body?: string
          category?: string
          cover_url?: string | null
          created_at?: string
          date_label?: string
          excerpt?: string
          id?: string
          published?: boolean
          reading_time?: string
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          category?: string
          cover_url?: string | null
          created_at?: string
          date_label?: string
          excerpt?: string
          id?: string
          published?: boolean
          reading_time?: string
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      registrations: {
        Row: {
          city: string
          competition_interest: string
          contact_person: string
          country: string
          created_at: string
          email: string
          handled: boolean
          id: string
          message: string
          number_of_students: string
          phone: string
          school_name: string
          school_type: string
        }
        Insert: {
          city?: string
          competition_interest?: string
          contact_person?: string
          country?: string
          created_at?: string
          email: string
          handled?: boolean
          id?: string
          message?: string
          number_of_students?: string
          phone?: string
          school_name: string
          school_type?: string
        }
        Update: {
          city?: string
          competition_interest?: string
          contact_person?: string
          country?: string
          created_at?: string
          email?: string
          handled?: boolean
          id?: string
          message?: string
          number_of_students?: string
          phone?: string
          school_name?: string
          school_type?: string
        }
        Relationships: []
      }
      results: {
        Row: {
          category: string
          competition: string
          created_at: string
          detail: string
          id: string
          name: string
          points: number
          rank: number
          updated_at: string
        }
        Insert: {
          category?: string
          competition?: string
          created_at?: string
          detail?: string
          id?: string
          name: string
          points?: number
          rank?: number
          updated_at?: string
        }
        Update: {
          category?: string
          competition?: string
          created_at?: string
          detail?: string
          id?: string
          name?: string
          points?: number
          rank?: number
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          address: string
          brand_name: string
          city: string
          country: string
          email: string
          facebook: string
          founded: string
          id: number
          instagram: string
          linkedin: string
          phone: string
          positioning: string
          statement: string
          twitter: string
          updated_at: string
          whatsapp: string
          youtube: string
        }
        Insert: {
          address?: string
          brand_name?: string
          city?: string
          country?: string
          email?: string
          facebook?: string
          founded?: string
          id?: number
          instagram?: string
          linkedin?: string
          phone?: string
          positioning?: string
          statement?: string
          twitter?: string
          updated_at?: string
          whatsapp?: string
          youtube?: string
        }
        Update: {
          address?: string
          brand_name?: string
          city?: string
          country?: string
          email?: string
          facebook?: string
          founded?: string
          id?: number
          instagram?: string
          linkedin?: string
          phone?: string
          positioning?: string
          statement?: string
          twitter?: string
          updated_at?: string
          whatsapp?: string
          youtube?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "editor" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "editor", "user"],
    },
  },
} as const
