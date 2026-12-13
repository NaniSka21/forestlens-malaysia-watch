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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      eco_reports: {
        Row: {
          category: string
          country: string
          created_at: string
          description: string
          district: string | null
          evidence_url: string | null
          id: string
          iso3: string
          latitude: number
          longitude: number
          observed_at: string
          reporter_name: string | null
          state: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category: string
          country?: string
          created_at?: string
          description: string
          district?: string | null
          evidence_url?: string | null
          id?: string
          iso3?: string
          latitude: number
          longitude: number
          observed_at: string
          reporter_name?: string | null
          state?: string | null
          status?: string
          title: string
        }
        Update: {
          category?: string
          country?: string
          created_at?: string
          description?: string
          district?: string | null
          evidence_url?: string | null
          id?: string
          iso3?: string
          latitude?: number
          longitude?: number
          observed_at?: string
          reporter_name?: string | null
          state?: string | null
          status?: string
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string
          bio: string
          display_name: string
          id: string
          organisation: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string
          bio?: string
          display_name?: string
          id: string
          organisation?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string
          bio?: string
          display_name?: string
          id?: string
          organisation?: string
          updated_at?: string
        }
        Relationships: []
      }
      recovery_bookmarks: {
        Row: {
          case_id: string
          created_at: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string
          owner_id: string
        }
        Update: {
          case_id?: string
          created_at?: string
          owner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recovery_bookmarks_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "recovery_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      recovery_cases: {
        Row: {
          category: string
          coordinate_precision: string | null
          country: string
          created_at: string
          description: string
          district: string
          evidence_classification: string | null
          id: string
          incident: string
          incident_date: string | null
          information_gap: string | null
          latitude: number
          location_source_url: string | null
          longitude: number
          organisation: string | null
          organisation_source: string | null
          original_source_name: string | null
          original_source_url: string | null
          owner_id: string
          source_date: string | null
          state: string
          status: string
          title: string
          updated_at: string
          verification: string
        }
        ComputedFields: never
        Insert: {
          category: string
          coordinate_precision?: string | null
          country?: string
          created_at?: string
          description: string
          district?: string
          evidence_classification?: string | null
          id?: string
          incident: string
          incident_date?: string | null
          information_gap?: string | null
          latitude: number
          location_source_url?: string | null
          longitude: number
          organisation?: string | null
          organisation_source?: string | null
          original_source_name?: string | null
          original_source_url?: string | null
          owner_id: string
          source_date?: string | null
          state: string
          status?: string
          title: string
          updated_at?: string
          verification?: string
        }
        Update: {
          category?: string
          coordinate_precision?: string | null
          country?: string
          created_at?: string
          description?: string
          district?: string
          evidence_classification?: string | null
          id?: string
          incident?: string
          incident_date?: string | null
          information_gap?: string | null
          latitude?: number
          location_source_url?: string | null
          longitude?: number
          organisation?: string | null
          organisation_source?: string | null
          original_source_name?: string | null
          original_source_url?: string | null
          owner_id?: string
          source_date?: string | null
          state?: string
          status?: string
          title?: string
          updated_at?: string
          verification?: string
        }
        Relationships: []
      }
      recovery_comments: {
        Row: {
          author_id: string
          body: string
          created_at: string
          discussion_id: string
          display_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          discussion_id: string
          display_name: string
          id?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          discussion_id?: string
          display_name?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recovery_comments_discussion_id_fkey"
            columns: ["discussion_id"]
            isOneToOne: false
            referencedRelation: "recovery_discussions"
            referencedColumns: ["id"]
          },
        ]
      }
      recovery_discussions: {
        Row: {
          author_id: string
          body: string
          country: string
          created_at: string
          display_name: string
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          country?: string
          created_at?: string
          display_name: string
          id?: string
          title: string
        }
        Update: {
          author_id?: string
          body?: string
          country?: string
          created_at?: string
          display_name?: string
          id?: string
          title?: string
        }
        Relationships: []
      }
      recovery_events: {
        Row: {
          attachments: string[]
          author_id: string
          body: string
          case_id: string
          classification: string
          created_at: string
          evidence_classification: string | null
          id: string
          kind: string
          published_at: string
          source_name: string | null
          source_url: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          attachments?: string[]
          author_id: string
          body: string
          case_id: string
          classification?: string
          created_at?: string
          evidence_classification?: string | null
          id?: string
          kind: string
          published_at?: string
          source_name?: string | null
          source_url?: string | null
          title: string
        }
        Update: {
          attachments?: string[]
          author_id?: string
          body?: string
          case_id?: string
          classification?: string
          created_at?: string
          evidence_classification?: string | null
          id?: string
          kind?: string
          published_at?: string
          source_name?: string | null
          source_url?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "recovery_events_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "recovery_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      restoration_projects: {
        Row: {
          area_ha: number | null
          country: string
          created_at: string
          id: string
          iso3: string
          latitude: number
          longitude: number
          name: string
          notes: string | null
          organisation: string | null
          source_url: string | null
          species: string | null
          start_date: string | null
          state: string | null
          status: string
          verification: string
        }
        ComputedFields: never
        Insert: {
          area_ha?: number | null
          country?: string
          created_at?: string
          id?: string
          iso3?: string
          latitude: number
          longitude: number
          name: string
          notes?: string | null
          organisation?: string | null
          source_url?: string | null
          species?: string | null
          start_date?: string | null
          state?: string | null
          status?: string
          verification?: string
        }
        Update: {
          area_ha?: number | null
          country?: string
          created_at?: string
          id?: string
          iso3?: string
          latitude?: number
          longitude?: number
          name?: string
          notes?: string | null
          organisation?: string | null
          source_url?: string | null
          species?: string | null
          start_date?: string | null
          state?: string | null
          status?: string
          verification?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
