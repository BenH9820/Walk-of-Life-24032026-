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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ambulance_requests: {
        Row: {
          additional_notes: string | null
          ambulance_notes: string | null
          ambulance_updated_at: string | null
          ambulance_updated_by: string | null
          ambulance_waiting_required: boolean | null
          approval_date: string | null
          case_description: string | null
          contact_person_id: string
          contact_person_name: string
          contact_person_phone: string
          contact_person_relation: string
          coordinator_name: string | null
          coordinator_type: string | null
          created_at: string
          created_by: string | null
          destination_address: string
          driver_name: string | null
          driver_phone: string | null
          escort_email: string | null
          escort_id: string | null
          escort_name: string | null
          escort_notes: string | null
          escort_phone: string | null
          escort_phone_secondary: string | null
          escort_pickup_address: string | null
          escort_pickup_same_location: boolean | null
          escort_relation: string | null
          family_name_for_waiting: string | null
          id: string
          known_medical_risks: string | null
          medical_equipment_adjustable_bed: boolean | null
          medical_equipment_catheter_kit: boolean | null
          medical_equipment_iv_kit: boolean | null
          medical_equipment_monitor: boolean | null
          medical_equipment_oxygen_system: boolean | null
          medical_equipment_suction: boolean | null
          medical_equipment_support_pillows: boolean | null
          medical_team_notes: string | null
          needs_oxygen: boolean | null
          needs_waiting: boolean | null
          needs_wheelchair: boolean | null
          org_contact_name: string
          org_contact_phone: string
          palliative_medical_file: boolean | null
          patient_id: string
          patient_name: string
          patient_phone: string | null
          patient_phone_secondary: string | null
          pickup_address: string
          pickup_has_elevator: boolean | null
          request_date: string
          required_medications_atropine: boolean | null
          required_medications_dexamethasone: boolean | null
          required_medications_midazolam: boolean | null
          required_medications_morphine: boolean | null
          required_medications_ondansetron: boolean | null
          responsible_name: string
          responsible_phone: string
          return_time: string | null
          round_trip: boolean | null
          service_type: string | null
          status: string
          trip_date: string
          trip_time: string
          updated_at: string
          waiver_form_url: string | null
          whatsapp_sent_at: string | null
        }
        Insert: {
          additional_notes?: string | null
          ambulance_notes?: string | null
          ambulance_updated_at?: string | null
          ambulance_updated_by?: string | null
          ambulance_waiting_required?: boolean | null
          approval_date?: string | null
          case_description?: string | null
          contact_person_id: string
          contact_person_name: string
          contact_person_phone: string
          contact_person_relation: string
          coordinator_name?: string | null
          coordinator_type?: string | null
          created_at?: string
          created_by?: string | null
          destination_address: string
          driver_name?: string | null
          driver_phone?: string | null
          escort_email?: string | null
          escort_id?: string | null
          escort_name?: string | null
          escort_notes?: string | null
          escort_phone?: string | null
          escort_phone_secondary?: string | null
          escort_pickup_address?: string | null
          escort_pickup_same_location?: boolean | null
          escort_relation?: string | null
          family_name_for_waiting?: string | null
          id?: string
          known_medical_risks?: string | null
          medical_equipment_adjustable_bed?: boolean | null
          medical_equipment_catheter_kit?: boolean | null
          medical_equipment_iv_kit?: boolean | null
          medical_equipment_monitor?: boolean | null
          medical_equipment_oxygen_system?: boolean | null
          medical_equipment_suction?: boolean | null
          medical_equipment_support_pillows?: boolean | null
          medical_team_notes?: string | null
          needs_oxygen?: boolean | null
          needs_waiting?: boolean | null
          needs_wheelchair?: boolean | null
          org_contact_name?: string
          org_contact_phone?: string
          palliative_medical_file?: boolean | null
          patient_id: string
          patient_name: string
          patient_phone?: string | null
          patient_phone_secondary?: string | null
          pickup_address: string
          pickup_has_elevator?: boolean | null
          request_date: string
          required_medications_atropine?: boolean | null
          required_medications_dexamethasone?: boolean | null
          required_medications_midazolam?: boolean | null
          required_medications_morphine?: boolean | null
          required_medications_ondansetron?: boolean | null
          responsible_name?: string
          responsible_phone?: string
          return_time?: string | null
          round_trip?: boolean | null
          service_type?: string | null
          status?: string
          trip_date: string
          trip_time: string
          updated_at?: string
          waiver_form_url?: string | null
          whatsapp_sent_at?: string | null
        }
        Update: {
          additional_notes?: string | null
          ambulance_notes?: string | null
          ambulance_updated_at?: string | null
          ambulance_updated_by?: string | null
          ambulance_waiting_required?: boolean | null
          approval_date?: string | null
          case_description?: string | null
          contact_person_id?: string
          contact_person_name?: string
          contact_person_phone?: string
          contact_person_relation?: string
          coordinator_name?: string | null
          coordinator_type?: string | null
          created_at?: string
          created_by?: string | null
          destination_address?: string
          driver_name?: string | null
          driver_phone?: string | null
          escort_email?: string | null
          escort_id?: string | null
          escort_name?: string | null
          escort_notes?: string | null
          escort_phone?: string | null
          escort_phone_secondary?: string | null
          escort_pickup_address?: string | null
          escort_pickup_same_location?: boolean | null
          escort_relation?: string | null
          family_name_for_waiting?: string | null
          id?: string
          known_medical_risks?: string | null
          medical_equipment_adjustable_bed?: boolean | null
          medical_equipment_catheter_kit?: boolean | null
          medical_equipment_iv_kit?: boolean | null
          medical_equipment_monitor?: boolean | null
          medical_equipment_oxygen_system?: boolean | null
          medical_equipment_suction?: boolean | null
          medical_equipment_support_pillows?: boolean | null
          medical_team_notes?: string | null
          needs_oxygen?: boolean | null
          needs_waiting?: boolean | null
          needs_wheelchair?: boolean | null
          org_contact_name?: string
          org_contact_phone?: string
          palliative_medical_file?: boolean | null
          patient_id?: string
          patient_name?: string
          patient_phone?: string | null
          patient_phone_secondary?: string | null
          pickup_address?: string
          pickup_has_elevator?: boolean | null
          request_date?: string
          required_medications_atropine?: boolean | null
          required_medications_dexamethasone?: boolean | null
          required_medications_midazolam?: boolean | null
          required_medications_morphine?: boolean | null
          required_medications_ondansetron?: boolean | null
          responsible_name?: string
          responsible_phone?: string
          return_time?: string | null
          round_trip?: boolean | null
          service_type?: string | null
          status?: string
          trip_date?: string
          trip_time?: string
          updated_at?: string
          waiver_form_url?: string | null
          whatsapp_sent_at?: string | null
        }
        Relationships: []
      }
      application_forms: {
        Row: {
          application_id: string
          completed_at: string | null
          created_at: string
          file_url: string | null
          form_data: Json | null
          form_type: string
          id: string
          status: string
          updated_at: string
        }
        Insert: {
          application_id: string
          completed_at?: string | null
          created_at?: string
          file_url?: string | null
          form_data?: Json | null
          form_type: string
          id?: string
          status?: string
          updated_at?: string
        }
        Update: {
          application_id?: string
          completed_at?: string | null
          created_at?: string
          file_url?: string | null
          form_data?: Json | null
          form_type?: string
          id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_forms_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "wish_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          changed_fields: string[] | null
          created_at: string
          id: string
          ip_address: string | null
          new_data: Json | null
          old_data: Json | null
          record_id: string
          table_name: string
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          changed_fields?: string[] | null
          created_at?: string
          id?: string
          ip_address?: string | null
          new_data?: Json | null
          old_data?: Json | null
          record_id: string
          table_name: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          changed_fields?: string[] | null
          created_at?: string
          id?: string
          ip_address?: string | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string
          table_name?: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      bulletin_messages: {
        Row: {
          background_color: string | null
          content: string
          content_en: string | null
          content_fr: string | null
          content_ru: string | null
          created_at: string
          display_order: number | null
          expires_at: string | null
          icon: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          link_text: string | null
          link_text_en: string | null
          link_text_fr: string | null
          link_text_ru: string | null
          link_url: string | null
          starts_at: string | null
          text_color: string | null
          title: string
          title_en: string | null
          title_fr: string | null
          title_ru: string | null
          updated_at: string
        }
        Insert: {
          background_color?: string | null
          content: string
          content_en?: string | null
          content_fr?: string | null
          content_ru?: string | null
          created_at?: string
          display_order?: number | null
          expires_at?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          link_text?: string | null
          link_text_en?: string | null
          link_text_fr?: string | null
          link_text_ru?: string | null
          link_url?: string | null
          starts_at?: string | null
          text_color?: string | null
          title: string
          title_en?: string | null
          title_fr?: string | null
          title_ru?: string | null
          updated_at?: string
        }
        Update: {
          background_color?: string | null
          content?: string
          content_en?: string | null
          content_fr?: string | null
          content_ru?: string | null
          created_at?: string
          display_order?: number | null
          expires_at?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          link_text?: string | null
          link_text_en?: string | null
          link_text_fr?: string | null
          link_text_ru?: string | null
          link_url?: string | null
          starts_at?: string | null
          text_color?: string | null
          title?: string
          title_en?: string | null
          title_fr?: string | null
          title_ru?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      case_notes: {
        Row: {
          conversation_id: string
          created_at: string
          id: string
          note: string
          staff_id: string
        }
        Insert: {
          conversation_id: string
          created_at?: string
          id?: string
          note: string
          staff_id: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          id?: string
          note?: string
          staff_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_notes_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      column_mapping_templates: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          is_default: boolean | null
          mapping: Json
          name: string
          source_system: Database["public"]["Enums"]["source_system"] | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_default?: boolean | null
          mapping: Json
          name: string
          source_system?: Database["public"]["Enums"]["source_system"] | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_default?: boolean | null
          mapping?: Json
          name?: string
          source_system?: Database["public"]["Enums"]["source_system"] | null
          updated_at?: string | null
        }
        Relationships: []
      }
      confidentiality_forms: {
        Row: {
          address: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          id_number: string
          phone: string
          role: string
          signature_data: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          id_number: string
          phone: string
          role: string
          signature_data: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          id_number?: string
          phone?: string
          role?: string
          signature_data?: string
          updated_at?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          account_name: string | null
          created_at: string | null
          department: string | null
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          last_synced_at: string | null
          lead_source: string | null
          mailing_city: string | null
          mailing_country: string | null
          mailing_postal_code: string | null
          mailing_state: string | null
          mailing_street: string | null
          phone: string | null
          salesforce_id: string
          title: string | null
          updated_at: string | null
        }
        Insert: {
          account_name?: string | null
          created_at?: string | null
          department?: string | null
          email: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          last_synced_at?: string | null
          lead_source?: string | null
          mailing_city?: string | null
          mailing_country?: string | null
          mailing_postal_code?: string | null
          mailing_state?: string | null
          mailing_street?: string | null
          phone?: string | null
          salesforce_id: string
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          account_name?: string | null
          created_at?: string | null
          department?: string | null
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          last_synced_at?: string | null
          lead_source?: string | null
          mailing_city?: string | null
          mailing_country?: string | null
          mailing_postal_code?: string | null
          mailing_state?: string | null
          mailing_street?: string | null
          phone?: string | null
          salesforce_id?: string
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      conversations: {
        Row: {
          assigned_to: string | null
          category: Database["public"]["Enums"]["service_category"] | null
          created_at: string
          id: string
          language: string
          priority: number
          resolved_at: string | null
          sentiment: Database["public"]["Enums"]["sentiment_type"] | null
          status: Database["public"]["Enums"]["case_status"]
          summary: string | null
          updated_at: string
          user_identifier: string | null
        }
        Insert: {
          assigned_to?: string | null
          category?: Database["public"]["Enums"]["service_category"] | null
          created_at?: string
          id?: string
          language?: string
          priority?: number
          resolved_at?: string | null
          sentiment?: Database["public"]["Enums"]["sentiment_type"] | null
          status?: Database["public"]["Enums"]["case_status"]
          summary?: string | null
          updated_at?: string
          user_identifier?: string | null
        }
        Update: {
          assigned_to?: string | null
          category?: Database["public"]["Enums"]["service_category"] | null
          created_at?: string
          id?: string
          language?: string
          priority?: number
          resolved_at?: string | null
          sentiment?: Database["public"]["Enums"]["sentiment_type"] | null
          status?: Database["public"]["Enums"]["case_status"]
          summary?: string | null
          updated_at?: string
          user_identifier?: string | null
        }
        Relationships: []
      }
      doctor_approvals: {
        Row: {
          created_at: string
          diagnosis: string
          doctor_institution: string | null
          doctor_license_number: string
          doctor_name: string
          doctor_specialty: string | null
          expires_at: string
          id: string
          limitations_notes: string | null
          medical_limitations: string[] | null
          patient_id: string
          patient_name: string
          pdf_url: string | null
          prognosis: string
          recommendations: string | null
          signature_data: string
          signed_at: string
          status: string
          token: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          diagnosis: string
          doctor_institution?: string | null
          doctor_license_number: string
          doctor_name: string
          doctor_specialty?: string | null
          expires_at?: string
          id?: string
          limitations_notes?: string | null
          medical_limitations?: string[] | null
          patient_id: string
          patient_name: string
          pdf_url?: string | null
          prognosis: string
          recommendations?: string | null
          signature_data: string
          signed_at?: string
          status?: string
          token: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          diagnosis?: string
          doctor_institution?: string | null
          doctor_license_number?: string
          doctor_name?: string
          doctor_specialty?: string | null
          expires_at?: string
          id?: string
          limitations_notes?: string | null
          medical_limitations?: string[] | null
          patient_id?: string
          patient_name?: string
          pdf_url?: string | null
          prognosis?: string
          recommendations?: string | null
          signature_data?: string
          signed_at?: string
          status?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      donation_history: {
        Row: {
          campaign_name: string | null
          certificate_url: string | null
          created_at: string
          donation_amount: number
          donation_channel: string | null
          donation_currency: string | null
          donation_type: string
          donor_id: string
          id: string
          notes: string | null
          thank_you_sent: boolean | null
          thank_you_sent_at: string | null
        }
        Insert: {
          campaign_name?: string | null
          certificate_url?: string | null
          created_at?: string
          donation_amount: number
          donation_channel?: string | null
          donation_currency?: string | null
          donation_type: string
          donor_id: string
          id?: string
          notes?: string | null
          thank_you_sent?: boolean | null
          thank_you_sent_at?: string | null
        }
        Update: {
          campaign_name?: string | null
          certificate_url?: string | null
          created_at?: string
          donation_amount?: number
          donation_channel?: string | null
          donation_currency?: string | null
          donation_type?: string
          donor_id?: string
          id?: string
          notes?: string | null
          thank_you_sent?: boolean | null
          thank_you_sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "donation_history_donor_id_fkey"
            columns: ["donor_id"]
            isOneToOne: false
            referencedRelation: "donors"
            referencedColumns: ["id"]
          },
        ]
      }
      donation_notification_settings: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          setting_key: string
          setting_value: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          setting_key: string
          setting_value: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          setting_key?: string
          setting_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      donation_notifications: {
        Row: {
          amount: number
          campaign_name: string | null
          created_at: string
          currency: string | null
          donation_id: string
          donor_email: string | null
          donor_name: string | null
          external_id: string | null
          id: string
          message: string | null
          notified_at: string | null
          source: string | null
        }
        Insert: {
          amount: number
          campaign_name?: string | null
          created_at?: string
          currency?: string | null
          donation_id: string
          donor_email?: string | null
          donor_name?: string | null
          external_id?: string | null
          id?: string
          message?: string | null
          notified_at?: string | null
          source?: string | null
        }
        Update: {
          amount?: number
          campaign_name?: string | null
          created_at?: string
          currency?: string | null
          donation_id?: string
          donor_email?: string | null
          donor_name?: string | null
          external_id?: string | null
          id?: string
          message?: string | null
          notified_at?: string | null
          source?: string | null
        }
        Relationships: []
      }
      donor_messages_log: {
        Row: {
          created_at: string
          donor_id: string
          error_message: string | null
          id: string
          message_type: string
          sent_via: string | null
          status: string | null
          subject: string | null
        }
        Insert: {
          created_at?: string
          donor_id: string
          error_message?: string | null
          id?: string
          message_type: string
          sent_via?: string | null
          status?: string | null
          subject?: string | null
        }
        Update: {
          created_at?: string
          donor_id?: string
          error_message?: string | null
          id?: string
          message_type?: string
          sent_via?: string | null
          status?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "donor_messages_log_donor_id_fkey"
            columns: ["donor_id"]
            isOneToOne: false
            referencedRelation: "donors"
            referencedColumns: ["id"]
          },
        ]
      }
      donor_profiles: {
        Row: {
          areas_of_interest: string[] | null
          connection_source: string | null
          connection_strength: number | null
          contact_id: string
          created_at: string | null
          donor_score: number | null
          donor_status: Database["public"]["Enums"]["donor_status"] | null
          engagement_level:
            | Database["public"]["Enums"]["engagement_level"]
            | null
          giving_capacity_estimate:
            | Database["public"]["Enums"]["giving_capacity"]
            | null
          id: string
          last_contact_date: string | null
          last_donation_date: string | null
          lifetime_giving_amount: number | null
          notes_development: string | null
          preferred_channel: string | null
          preferred_language: string | null
          updated_at: string | null
        }
        Insert: {
          areas_of_interest?: string[] | null
          connection_source?: string | null
          connection_strength?: number | null
          contact_id: string
          created_at?: string | null
          donor_score?: number | null
          donor_status?: Database["public"]["Enums"]["donor_status"] | null
          engagement_level?:
            | Database["public"]["Enums"]["engagement_level"]
            | null
          giving_capacity_estimate?:
            | Database["public"]["Enums"]["giving_capacity"]
            | null
          id?: string
          last_contact_date?: string | null
          last_donation_date?: string | null
          lifetime_giving_amount?: number | null
          notes_development?: string | null
          preferred_channel?: string | null
          preferred_language?: string | null
          updated_at?: string | null
        }
        Update: {
          areas_of_interest?: string[] | null
          connection_source?: string | null
          connection_strength?: number | null
          contact_id?: string
          created_at?: string | null
          donor_score?: number | null
          donor_status?: Database["public"]["Enums"]["donor_status"] | null
          engagement_level?:
            | Database["public"]["Enums"]["engagement_level"]
            | null
          giving_capacity_estimate?:
            | Database["public"]["Enums"]["giving_capacity"]
            | null
          id?: string
          last_contact_date?: string | null
          last_donation_date?: string | null
          lifetime_giving_amount?: number | null
          notes_development?: string | null
          preferred_channel?: string | null
          preferred_language?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "donor_profiles_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "master_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      donors: {
        Row: {
          birthday_greeting_sent_year: number | null
          campaign_name: string | null
          certificate_generated: boolean | null
          city: string | null
          consent_updates: boolean | null
          country: string | null
          created_at: string
          date_of_birth: string | null
          donation_amount: number | null
          donation_channel: string | null
          donation_count: number | null
          donation_currency: string | null
          donation_date: string
          donation_type: string
          email: string
          full_name: string
          gender: string | null
          id: string
          job_title: string | null
          last_contact_date: string | null
          lifetime_donations: number | null
          mobile_phone: string | null
          notes: string | null
          organization_name: string | null
          postal_code: string | null
          preferred_contact: string | null
          preferred_language: string | null
          source_of_connection: string | null
          street_address: string | null
          thank_you_sent: boolean | null
          updated_at: string
        }
        Insert: {
          birthday_greeting_sent_year?: number | null
          campaign_name?: string | null
          certificate_generated?: boolean | null
          city?: string | null
          consent_updates?: boolean | null
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          donation_amount?: number | null
          donation_channel?: string | null
          donation_count?: number | null
          donation_currency?: string | null
          donation_date?: string
          donation_type: string
          email: string
          full_name: string
          gender?: string | null
          id?: string
          job_title?: string | null
          last_contact_date?: string | null
          lifetime_donations?: number | null
          mobile_phone?: string | null
          notes?: string | null
          organization_name?: string | null
          postal_code?: string | null
          preferred_contact?: string | null
          preferred_language?: string | null
          source_of_connection?: string | null
          street_address?: string | null
          thank_you_sent?: boolean | null
          updated_at?: string
        }
        Update: {
          birthday_greeting_sent_year?: number | null
          campaign_name?: string | null
          certificate_generated?: boolean | null
          city?: string | null
          consent_updates?: boolean | null
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          donation_amount?: number | null
          donation_channel?: string | null
          donation_count?: number | null
          donation_currency?: string | null
          donation_date?: string
          donation_type?: string
          email?: string
          full_name?: string
          gender?: string | null
          id?: string
          job_title?: string | null
          last_contact_date?: string | null
          lifetime_donations?: number | null
          mobile_phone?: string | null
          notes?: string | null
          organization_name?: string | null
          postal_code?: string | null
          preferred_contact?: string | null
          preferred_language?: string | null
          source_of_connection?: string | null
          street_address?: string | null
          thank_you_sent?: boolean | null
          updated_at?: string
        }
        Relationships: []
      }
      evangelists: {
        Row: {
          created_at: string
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          organization: string | null
          phone: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          organization?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          organization?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      event_volunteers: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          confirmed: boolean | null
          event_id: string
          feedback: string | null
          id: string
          volunteer_id: string
        }
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          confirmed?: boolean | null
          event_id: string
          feedback?: string | null
          id?: string
          volunteer_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          confirmed?: boolean | null
          event_id?: string
          feedback?: string | null
          id?: string
          volunteer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_volunteers_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_volunteers_volunteer_id_fkey"
            columns: ["volunteer_id"]
            isOneToOne: false
            referencedRelation: "volunteer_specialists"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          address: string
          assigned_coordinator: string | null
          attachments_urls: string[] | null
          city: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          duration_hours: number | null
          event_cost: number | null
          event_description: string
          event_type: Database["public"]["Enums"]["event_type"]
          family_feedback: string | null
          id: string
          patient_id: string
          region: Database["public"]["Enums"]["region_type"]
          requested_date: string
          requested_time: string
          requires_medical_transport: boolean | null
          status: Database["public"]["Enums"]["event_status"]
          transport_notes: string | null
          updated_at: string
          volunteer_feedback: string | null
        }
        Insert: {
          address: string
          assigned_coordinator?: string | null
          attachments_urls?: string[] | null
          city: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          duration_hours?: number | null
          event_cost?: number | null
          event_description: string
          event_type: Database["public"]["Enums"]["event_type"]
          family_feedback?: string | null
          id?: string
          patient_id: string
          region: Database["public"]["Enums"]["region_type"]
          requested_date: string
          requested_time: string
          requires_medical_transport?: boolean | null
          status?: Database["public"]["Enums"]["event_status"]
          transport_notes?: string | null
          updated_at?: string
          volunteer_feedback?: string | null
        }
        Update: {
          address?: string
          assigned_coordinator?: string | null
          attachments_urls?: string[] | null
          city?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          duration_hours?: number | null
          event_cost?: number | null
          event_description?: string
          event_type?: Database["public"]["Enums"]["event_type"]
          family_feedback?: string | null
          id?: string
          patient_id?: string
          region?: Database["public"]["Enums"]["region_type"]
          requested_date?: string
          requested_time?: string
          requires_medical_transport?: boolean | null
          status?: Database["public"]["Enums"]["event_status"]
          transport_notes?: string | null
          updated_at?: string
          volunteer_feedback?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      family_feedback_surveys: {
        Row: {
          access_token: string
          additional_comments: string | null
          completed_at: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          event_id: string
          id: string
          needs_match: number | null
          overall_satisfaction: number | null
          patient_id: string
          response_time: number | null
          sent_at: string | null
          service_quality: number | null
          staff_professionalism: number | null
          status: string
          updated_at: string
          what_could_improve: string | null
          what_went_well: string | null
          would_recommend: boolean | null
        }
        Insert: {
          access_token?: string
          additional_comments?: string | null
          completed_at?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          event_id: string
          id?: string
          needs_match?: number | null
          overall_satisfaction?: number | null
          patient_id: string
          response_time?: number | null
          sent_at?: string | null
          service_quality?: number | null
          staff_professionalism?: number | null
          status?: string
          updated_at?: string
          what_could_improve?: string | null
          what_went_well?: string | null
          would_recommend?: boolean | null
        }
        Update: {
          access_token?: string
          additional_comments?: string | null
          completed_at?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          event_id?: string
          id?: string
          needs_match?: number | null
          overall_satisfaction?: number | null
          patient_id?: string
          response_time?: number | null
          sent_at?: string | null
          service_quality?: number | null
          staff_professionalism?: number | null
          status?: string
          updated_at?: string
          what_could_improve?: string | null
          what_went_well?: string | null
          would_recommend?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "family_feedback_surveys_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "family_feedback_surveys_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      form_links: {
        Row: {
          access_token: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          form_type: string
          id: string
          patient_id: string | null
          patient_name: string
          status: string
          target_audience: string
          used_at: string | null
        }
        Insert: {
          access_token?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          form_type: string
          id?: string
          patient_id?: string | null
          patient_name: string
          status?: string
          target_audience: string
          used_at?: string | null
        }
        Update: {
          access_token?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          form_type?: string
          id?: string
          patient_id?: string | null
          patient_name?: string
          status?: string
          target_audience?: string
          used_at?: string | null
        }
        Relationships: []
      }
      form_submissions_log: {
        Row: {
          created_at: string
          form_type: string
          id: string
          ip_address: string | null
          submitted_at: string
          user_identifier: string
        }
        Insert: {
          created_at?: string
          form_type: string
          id?: string
          ip_address?: string | null
          submitted_at?: string
          user_identifier: string
        }
        Update: {
          created_at?: string
          form_type?: string
          id?: string
          ip_address?: string | null
          submitted_at?: string
          user_identifier?: string
        }
        Relationships: []
      }
      foundation_videos: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          display_order: number | null
          duration_seconds: number | null
          id: string
          is_published: boolean | null
          tags: string[] | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          video_type: string
          video_url: string | null
          youtube_url: string | null
        }
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          display_order?: number | null
          duration_seconds?: number | null
          id?: string
          is_published?: boolean | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          video_type?: string
          video_url?: string | null
          youtube_url?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          display_order?: number | null
          duration_seconds?: number | null
          id?: string
          is_published?: boolean | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_type?: string
          video_url?: string | null
          youtube_url?: string | null
        }
        Relationships: []
      }
      import_logs: {
        Row: {
          completed_at: string | null
          created_at: string | null
          error_message: string | null
          file_name: string | null
          id: string
          imported_by: string | null
          records_created: number | null
          records_duplicates: number | null
          records_skipped: number | null
          records_total: number | null
          records_updated: number | null
          source_description: string | null
          source_system: Database["public"]["Enums"]["source_system"] | null
          status: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          file_name?: string | null
          id?: string
          imported_by?: string | null
          records_created?: number | null
          records_duplicates?: number | null
          records_skipped?: number | null
          records_total?: number | null
          records_updated?: number | null
          source_description?: string | null
          source_system?: Database["public"]["Enums"]["source_system"] | null
          status?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          file_name?: string | null
          id?: string
          imported_by?: string | null
          records_created?: number | null
          records_duplicates?: number | null
          records_skipped?: number | null
          records_total?: number | null
          records_updated?: number | null
          source_description?: string | null
          source_system?: Database["public"]["Enums"]["source_system"] | null
          status?: string | null
        }
        Relationships: []
      }
      in_kind_donations: {
        Row: {
          address: string | null
          admin_notes: string | null
          allow_public_recognition: boolean | null
          company_name: string | null
          coordination_method: string
          created_at: string
          date_range_end: string | null
          date_range_start: string | null
          donation_description: string
          donation_types: string[]
          email: string
          estimated_value: number | null
          first_name: string
          frequency: string
          geographic_coverage: string[]
          id: string
          languages: string[]
          last_name: string
          limitations: string | null
          newsletter_consent: boolean | null
          phone: string
          preferred_days: string[]
          preferred_hours: string | null
          quantity: number
          recognition_preference: string | null
          role: string | null
          service_areas: string[]
          service_location: string | null
          short_notice: boolean | null
          signature_data: string
          signature_date: string
          status: string
          unit_type: string
          updated_at: string
        }
        Insert: {
          address?: string | null
          admin_notes?: string | null
          allow_public_recognition?: boolean | null
          company_name?: string | null
          coordination_method: string
          created_at?: string
          date_range_end?: string | null
          date_range_start?: string | null
          donation_description: string
          donation_types: string[]
          email: string
          estimated_value?: number | null
          first_name: string
          frequency: string
          geographic_coverage: string[]
          id?: string
          languages: string[]
          last_name: string
          limitations?: string | null
          newsletter_consent?: boolean | null
          phone: string
          preferred_days: string[]
          preferred_hours?: string | null
          quantity: number
          recognition_preference?: string | null
          role?: string | null
          service_areas: string[]
          service_location?: string | null
          short_notice?: boolean | null
          signature_data: string
          signature_date: string
          status?: string
          unit_type: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          admin_notes?: string | null
          allow_public_recognition?: boolean | null
          company_name?: string | null
          coordination_method?: string
          created_at?: string
          date_range_end?: string | null
          date_range_start?: string | null
          donation_description?: string
          donation_types?: string[]
          email?: string
          estimated_value?: number | null
          first_name?: string
          frequency?: string
          geographic_coverage?: string[]
          id?: string
          languages?: string[]
          last_name?: string
          limitations?: string | null
          newsletter_consent?: boolean | null
          phone?: string
          preferred_days?: string[]
          preferred_hours?: string | null
          quantity?: number
          recognition_preference?: string | null
          role?: string | null
          service_areas?: string[]
          service_location?: string | null
          short_notice?: boolean | null
          signature_data?: string
          signature_date?: string
          status?: string
          unit_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      institutional_feedback: {
        Row: {
          additional_notes: string | null
          clarity_rating: number | null
          conduct_rating: number | null
          consent_type: string | null
          continuity_rating: number | null
          created_at: string
          id: string
          improvement: string | null
          institution_name: string | null
          institution_type: string
          institutional_value: string | null
          language: string | null
          patient_contribution: string | null
          respondent_contact: string | null
          respondent_name: string | null
          responsiveness_rating: number | null
          status: string | null
          updated_at: string
          volunteer_integration: string | null
        }
        Insert: {
          additional_notes?: string | null
          clarity_rating?: number | null
          conduct_rating?: number | null
          consent_type?: string | null
          continuity_rating?: number | null
          created_at?: string
          id?: string
          improvement?: string | null
          institution_name?: string | null
          institution_type: string
          institutional_value?: string | null
          language?: string | null
          patient_contribution?: string | null
          respondent_contact?: string | null
          respondent_name?: string | null
          responsiveness_rating?: number | null
          status?: string | null
          updated_at?: string
          volunteer_integration?: string | null
        }
        Update: {
          additional_notes?: string | null
          clarity_rating?: number | null
          conduct_rating?: number | null
          consent_type?: string | null
          continuity_rating?: number | null
          created_at?: string
          id?: string
          improvement?: string | null
          institution_name?: string | null
          institution_type?: string
          institutional_value?: string | null
          language?: string | null
          patient_contribution?: string | null
          respondent_contact?: string | null
          respondent_name?: string | null
          responsiveness_rating?: number | null
          status?: string | null
          updated_at?: string
          volunteer_integration?: string | null
        }
        Relationships: []
      }
      international_donors: {
        Row: {
          alignment_score: number | null
          contact_status: string | null
          country: string
          created_at: string
          email_opt_out: boolean
          focus_area: string | null
          id: string
          last_contacted_at: string | null
          notes: string | null
          organization_name: string
          phone: string | null
          primary_email: string | null
          secondary_email: string | null
          tier: string | null
          type: string
          updated_at: string
          website: string | null
        }
        Insert: {
          alignment_score?: number | null
          contact_status?: string | null
          country: string
          created_at?: string
          email_opt_out?: boolean
          focus_area?: string | null
          id?: string
          last_contacted_at?: string | null
          notes?: string | null
          organization_name: string
          phone?: string | null
          primary_email?: string | null
          secondary_email?: string | null
          tier?: string | null
          type: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          alignment_score?: number | null
          contact_status?: string | null
          country?: string
          created_at?: string
          email_opt_out?: boolean
          focus_area?: string | null
          id?: string
          last_contacted_at?: string | null
          notes?: string | null
          organization_name?: string
          phone?: string | null
          primary_email?: string | null
          secondary_email?: string | null
          tier?: string | null
          type?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      mail_merge_logs: {
        Row: {
          created_at: string
          errors: string[] | null
          failed_count: number
          from_email: string
          from_name: string
          id: string
          include_logo: boolean
          is_rtl: boolean
          recipient_count: number
          recipient_source: string
          sent_by: string | null
          sent_count: number
          subject: string
          test_mode: boolean
        }
        Insert: {
          created_at?: string
          errors?: string[] | null
          failed_count?: number
          from_email: string
          from_name: string
          id?: string
          include_logo?: boolean
          is_rtl?: boolean
          recipient_count?: number
          recipient_source: string
          sent_by?: string | null
          sent_count?: number
          subject: string
          test_mode?: boolean
        }
        Update: {
          created_at?: string
          errors?: string[] | null
          failed_count?: number
          from_email?: string
          from_name?: string
          id?: string
          include_logo?: boolean
          is_rtl?: boolean
          recipient_count?: number
          recipient_source?: string
          sent_by?: string | null
          sent_count?: number
          subject?: string
          test_mode?: boolean
        }
        Relationships: []
      }
      mail_merge_recipients: {
        Row: {
          error_message: string | null
          id: string
          merge_log_id: string
          recipient_email: string
          recipient_name: string | null
          recipient_source_id: string | null
          sent_at: string
          status: string
        }
        Insert: {
          error_message?: string | null
          id?: string
          merge_log_id: string
          recipient_email: string
          recipient_name?: string | null
          recipient_source_id?: string | null
          sent_at?: string
          status?: string
        }
        Update: {
          error_message?: string | null
          id?: string
          merge_log_id?: string
          recipient_email?: string
          recipient_name?: string | null
          recipient_source_id?: string | null
          sent_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "mail_merge_recipients_merge_log_id_fkey"
            columns: ["merge_log_id"]
            isOneToOne: false
            referencedRelation: "mail_merge_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      master_contacts: {
        Row: {
          category: Database["public"]["Enums"]["contact_category"] | null
          city: string | null
          consent_status: Database["public"]["Enums"]["consent_status"] | null
          country: string | null
          created_at: string | null
          created_by: string | null
          email_opt_out: boolean
          email_primary: string | null
          email_secondary: string | null
          first_name: string | null
          full_name: string
          id: string
          is_active: boolean | null
          is_duplicate_of: string | null
          job_title: string | null
          last_name: string | null
          linkedin_url: string | null
          notes: string | null
          organization_name: string | null
          phone_mobile: string | null
          phone_other: string | null
          relationship_type:
            | Database["public"]["Enums"]["relationship_type"]
            | null
          source_file_name: string | null
          source_system: Database["public"]["Enums"]["source_system"] | null
          tags: string[] | null
          updated_at: string | null
        }
        Insert: {
          category?: Database["public"]["Enums"]["contact_category"] | null
          city?: string | null
          consent_status?: Database["public"]["Enums"]["consent_status"] | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          email_opt_out?: boolean
          email_primary?: string | null
          email_secondary?: string | null
          first_name?: string | null
          full_name: string
          id?: string
          is_active?: boolean | null
          is_duplicate_of?: string | null
          job_title?: string | null
          last_name?: string | null
          linkedin_url?: string | null
          notes?: string | null
          organization_name?: string | null
          phone_mobile?: string | null
          phone_other?: string | null
          relationship_type?:
            | Database["public"]["Enums"]["relationship_type"]
            | null
          source_file_name?: string | null
          source_system?: Database["public"]["Enums"]["source_system"] | null
          tags?: string[] | null
          updated_at?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["contact_category"] | null
          city?: string | null
          consent_status?: Database["public"]["Enums"]["consent_status"] | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          email_opt_out?: boolean
          email_primary?: string | null
          email_secondary?: string | null
          first_name?: string | null
          full_name?: string
          id?: string
          is_active?: boolean | null
          is_duplicate_of?: string | null
          job_title?: string | null
          last_name?: string | null
          linkedin_url?: string | null
          notes?: string | null
          organization_name?: string | null
          phone_mobile?: string | null
          phone_other?: string | null
          relationship_type?:
            | Database["public"]["Enums"]["relationship_type"]
            | null
          source_file_name?: string | null
          source_system?: Database["public"]["Enums"]["source_system"] | null
          tags?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "master_contacts_is_duplicate_of_fkey"
            columns: ["is_duplicate_of"]
            isOneToOne: false
            referencedRelation: "master_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      memory_stories: {
        Row: {
          category: string
          created_at: string
          description: string
          display_order: number
          id: string
          media_type: string | null
          media_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          description: string
          display_order?: number
          id?: string
          media_type?: string | null
          media_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          display_order?: number
          id?: string
          media_type?: string | null
          media_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      moments_stories: {
        Row: {
          created_at: string
          date: string
          description: string
          display_order: number
          icon_color: string
          id: string
          media_type: string | null
          media_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          date: string
          description: string
          display_order?: number
          icon_color?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date?: string
          description?: string
          display_order?: number
          icon_color?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_subscriptions: {
        Row: {
          created_at: string
          email: string
          first_name: string | null
          id: string
          is_active: boolean
          last_name: string | null
          subscribed_at: string
          unsubscribe_token: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          last_name?: string | null
          subscribed_at?: string
          unsubscribe_token?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          last_name?: string | null
          subscribed_at?: string
          unsubscribe_token?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      newsletters: {
        Row: {
          created_at: string
          description: string
          display_order: number
          file_url: string
          id: string
          issue_number: number
          publish_date: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description: string
          display_order?: number
          file_url: string
          id?: string
          issue_number: number
          publish_date: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          file_url?: string
          id?: string
          issue_number?: number
          publish_date?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      palliative_news: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          title: string
          updated_at: string
          url: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          title: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          title?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      partner_organizations: {
        Row: {
          created_at: string
          display_order: number
          id: string
          logo_url: string
          name: string
          updated_at: string
          website_url: string | null
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          logo_url: string
          name: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          logo_url?: string
          name?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      patient_support_agreements: {
        Row: {
          access_token: string | null
          created_at: string
          family_representative_id: string
          family_representative_name: string
          family_representative_phone: string
          family_representative_relation: string
          family_signature: string
          id: string
          para_medical_request: string | null
          patient_address: string | null
          patient_id: string
          patient_name: string
          patient_phone: string
          patient_signature: string
          staff_notes: string | null
          status: string | null
          updated_at: string
        }
        Insert: {
          access_token?: string | null
          created_at?: string
          family_representative_id: string
          family_representative_name: string
          family_representative_phone: string
          family_representative_relation: string
          family_signature: string
          id?: string
          para_medical_request?: string | null
          patient_address?: string | null
          patient_id: string
          patient_name: string
          patient_phone: string
          patient_signature: string
          staff_notes?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string | null
          created_at?: string
          family_representative_id?: string
          family_representative_name?: string
          family_representative_phone?: string
          family_representative_relation?: string
          family_signature?: string
          id?: string
          para_medical_request?: string | null
          patient_address?: string | null
          patient_id?: string
          patient_name?: string
          patient_phone?: string
          patient_signature?: string
          staff_notes?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      patients: {
        Row: {
          address: string | null
          age: number | null
          city: string
          created_at: string
          created_by: string | null
          email: string | null
          emergency_contact_email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          full_name: string
          gender: string | null
          id: string
          id_number: string
          medical_condition: string | null
          notes: string | null
          phone: string | null
          preferred_language: string | null
          region: Database["public"]["Enums"]["region_type"]
          updated_at: string
        }
        Insert: {
          address?: string | null
          age?: number | null
          city: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          emergency_contact_email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          full_name: string
          gender?: string | null
          id?: string
          id_number: string
          medical_condition?: string | null
          notes?: string | null
          phone?: string | null
          preferred_language?: string | null
          region: Database["public"]["Enums"]["region_type"]
          updated_at?: string
        }
        Update: {
          address?: string | null
          age?: number | null
          city?: string
          created_at?: string
          created_by?: string | null
          email?: string | null
          emergency_contact_email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          full_name?: string
          gender?: string | null
          id?: string
          id_number?: string
          medical_condition?: string | null
          notes?: string | null
          phone?: string | null
          preferred_language?: string | null
          region?: Database["public"]["Enums"]["region_type"]
          updated_at?: string
        }
        Relationships: []
      }
      potential_donors_no_email: {
        Row: {
          country: string | null
          created_at: string
          full_name: string
          id: string
          job_title: string | null
          notes: string | null
          organization: string | null
          phone: string | null
          source_file: string | null
        }
        Insert: {
          country?: string | null
          created_at?: string
          full_name: string
          id?: string
          job_title?: string | null
          notes?: string | null
          organization?: string | null
          phone?: string | null
          source_file?: string | null
        }
        Update: {
          country?: string | null
          created_at?: string
          full_name?: string
          id?: string
          job_title?: string | null
          notes?: string | null
          organization?: string | null
          phone?: string | null
          source_file?: string | null
        }
        Relationships: []
      }
      power_of_attorney_forms: {
        Row: {
          attorney_id: string
          attorney_name: string
          attorney_signature: string
          authorizations: string[]
          created_at: string
          email: string
          id: string
          initials_patient: string | null
          legal_disclaimer_ack: boolean
          patient_id: string
          patient_name: string
          patient_signature: string
          phone: string
          relation: string
          signed_pdf_url: string | null
          updated_at: string
          valid_from: string
          valid_until: string | null
        }
        Insert: {
          attorney_id: string
          attorney_name: string
          attorney_signature: string
          authorizations?: string[]
          created_at?: string
          email: string
          id?: string
          initials_patient?: string | null
          legal_disclaimer_ack?: boolean
          patient_id: string
          patient_name: string
          patient_signature: string
          phone: string
          relation: string
          signed_pdf_url?: string | null
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Update: {
          attorney_id?: string
          attorney_name?: string
          attorney_signature?: string
          authorizations?: string[]
          created_at?: string
          email?: string
          id?: string
          initials_patient?: string | null
          legal_disclaimer_ack?: boolean
          patient_id?: string
          patient_name?: string
          patient_signature?: string
          phone?: string
          relation?: string
          signed_pdf_url?: string | null
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: []
      }
      pwa_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          setting_key: string
          setting_value: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key: string
          setting_value: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          setting_key?: string
          setting_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      recaptcha_logs: {
        Row: {
          action: string | null
          created_at: string
          error_message: string | null
          form_type: string
          id: string
          ip_address: string | null
          recaptcha_score: number | null
          success: boolean
          user_agent: string | null
          user_identifier: string | null
        }
        Insert: {
          action?: string | null
          created_at?: string
          error_message?: string | null
          form_type: string
          id?: string
          ip_address?: string | null
          recaptcha_score?: number | null
          success: boolean
          user_agent?: string | null
          user_identifier?: string | null
        }
        Update: {
          action?: string | null
          created_at?: string
          error_message?: string | null
          form_type?: string
          id?: string
          ip_address?: string | null
          recaptcha_score?: number | null
          success?: boolean
          user_agent?: string | null
          user_identifier?: string | null
        }
        Relationships: []
      }
      regional_coordinators: {
        Row: {
          created_at: string
          id: string
          region: Database["public"]["Enums"]["region_type"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          region: Database["public"]["Enums"]["region_type"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          region?: Database["public"]["Enums"]["region_type"]
          user_id?: string
        }
        Relationships: []
      }
      staff_notifications: {
        Row: {
          created_at: string
          created_by: string | null
          created_by_name: string | null
          expires_at: string | null
          id: string
          is_broadcast: boolean
          is_read: boolean
          link_url: string | null
          message: string
          read_at: string | null
          recipient_id: string | null
          title: string
          type: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          expires_at?: string | null
          id?: string
          is_broadcast?: boolean
          is_read?: boolean
          link_url?: string | null
          message: string
          read_at?: string | null
          recipient_id?: string | null
          title: string
          type?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          expires_at?: string | null
          id?: string
          is_broadcast?: boolean
          is_read?: boolean
          link_url?: string | null
          message?: string
          read_at?: string | null
          recipient_id?: string | null
          title?: string
          type?: string
        }
        Relationships: []
      }
      staff_profiles: {
        Row: {
          created_at: string
          department: string | null
          email: string
          full_name: string
          id: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          department?: string | null
          email: string
          full_name: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          department?: string | null
          email?: string
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      staff_tasks: {
        Row: {
          assigned_to: string | null
          assigned_to_name: string | null
          category: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          created_by_name: string | null
          description: string | null
          due_date: string | null
          id: string
          notes: string | null
          priority: string
          related_event_id: string | null
          related_patient_id: string | null
          related_patient_name: string | null
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          assigned_to_name?: string | null
          category?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          priority?: string
          related_event_id?: string | null
          related_patient_id?: string | null
          related_patient_name?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          assigned_to_name?: string | null
          category?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          created_by_name?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          priority?: string
          related_event_id?: string | null
          related_patient_id?: string | null
          related_patient_name?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      sync_logs: {
        Row: {
          details: Json | null
          error_message: string | null
          id: string
          records_count: number | null
          status: string | null
          sync_type: string
          triggered_at: string | null
          triggered_by: string | null
        }
        Insert: {
          details?: Json | null
          error_message?: string | null
          id?: string
          records_count?: number | null
          status?: string | null
          sync_type: string
          triggered_at?: string | null
          triggered_by?: string | null
        }
        Update: {
          details?: Json | null
          error_message?: string | null
          id?: string
          records_count?: number | null
          status?: string | null
          sync_type?: string
          triggered_at?: string | null
          triggered_by?: string | null
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author_name: string
          content: string
          created_at: string
          date: string
          display_order: number
          id: string
          updated_at: string
        }
        Insert: {
          author_name: string
          content: string
          created_at?: string
          date: string
          display_order?: number
          id?: string
          updated_at?: string
        }
        Update: {
          author_name?: string
          content?: string
          created_at?: string
          date?: string
          display_order?: number
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      transparency_documents: {
        Row: {
          created_at: string
          description: string
          display_order: number
          file_url: string | null
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description: string
          display_order?: number
          file_url?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          file_url?: string | null
          id?: string
          name?: string
          updated_at?: string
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
      volunteer_registrations: {
        Row: {
          address: string
          admin_notes: string | null
          birth_date: string
          created_at: string
          email: string
          first_name: string
          id: string
          id_number: string
          last_name: string
          phone: string
          region: string
          status: string
          updated_at: string
          volunteer_types: string[]
        }
        Insert: {
          address: string
          admin_notes?: string | null
          birth_date: string
          created_at?: string
          email: string
          first_name: string
          id?: string
          id_number: string
          last_name: string
          phone: string
          region: string
          status?: string
          updated_at?: string
          volunteer_types: string[]
        }
        Update: {
          address?: string
          admin_notes?: string | null
          birth_date?: string
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          id_number?: string
          last_name?: string
          phone?: string
          region?: string
          status?: string
          updated_at?: string
          volunteer_types?: string[]
        }
        Relationships: []
      }
      volunteer_specialists: {
        Row: {
          available_days: string[] | null
          available_hours: string | null
          created_at: string
          email: string | null
          full_name: string
          has_vehicle: boolean | null
          id: string
          insurance_valid_until: string | null
          is_active: boolean | null
          is_mobile: boolean | null
          languages: string[] | null
          notes: string | null
          phone: string
          region: Database["public"]["Enums"]["region_type"]
          specialty: Database["public"]["Enums"]["specialty_type"]
          specialty_description: string | null
          updated_at: string
        }
        Insert: {
          available_days?: string[] | null
          available_hours?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          has_vehicle?: boolean | null
          id?: string
          insurance_valid_until?: string | null
          is_active?: boolean | null
          is_mobile?: boolean | null
          languages?: string[] | null
          notes?: string | null
          phone: string
          region: Database["public"]["Enums"]["region_type"]
          specialty: Database["public"]["Enums"]["specialty_type"]
          specialty_description?: string | null
          updated_at?: string
        }
        Update: {
          available_days?: string[] | null
          available_hours?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          has_vehicle?: boolean | null
          id?: string
          insurance_valid_until?: string | null
          is_active?: boolean | null
          is_mobile?: boolean | null
          languages?: string[] | null
          notes?: string | null
          phone?: string
          region?: Database["public"]["Enums"]["region_type"]
          specialty?: Database["public"]["Enums"]["specialty_type"]
          specialty_description?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      wish_applications: {
        Row: {
          access_token: string | null
          created_at: string
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relation: string | null
          id: string
          medical_condition: string | null
          medical_equipment_needed: string[] | null
          mobility_status: string | null
          patient_address: string | null
          patient_age: number | null
          patient_city: string | null
          patient_email: string | null
          patient_gender: string | null
          patient_id_number: string
          patient_name: string
          patient_phone: string | null
          preferred_dates: string | null
          prognosis: string | null
          special_requirements: string | null
          staff_notes: string | null
          status: string
          submitted_at: string | null
          submitter_id: string | null
          submitter_name: string | null
          submitter_role: string | null
          submitter_type: string | null
          treating_institution: string | null
          treating_physician: string | null
          updated_at: string
          wish_description: string | null
          wish_priority: string | null
          wish_type: string | null
        }
        Insert: {
          access_token?: string | null
          created_at?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relation?: string | null
          id?: string
          medical_condition?: string | null
          medical_equipment_needed?: string[] | null
          mobility_status?: string | null
          patient_address?: string | null
          patient_age?: number | null
          patient_city?: string | null
          patient_email?: string | null
          patient_gender?: string | null
          patient_id_number: string
          patient_name: string
          patient_phone?: string | null
          preferred_dates?: string | null
          prognosis?: string | null
          special_requirements?: string | null
          staff_notes?: string | null
          status?: string
          submitted_at?: string | null
          submitter_id?: string | null
          submitter_name?: string | null
          submitter_role?: string | null
          submitter_type?: string | null
          treating_institution?: string | null
          treating_physician?: string | null
          updated_at?: string
          wish_description?: string | null
          wish_priority?: string | null
          wish_type?: string | null
        }
        Update: {
          access_token?: string | null
          created_at?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relation?: string | null
          id?: string
          medical_condition?: string | null
          medical_equipment_needed?: string[] | null
          mobility_status?: string | null
          patient_address?: string | null
          patient_age?: number | null
          patient_city?: string | null
          patient_email?: string | null
          patient_gender?: string | null
          patient_id_number?: string
          patient_name?: string
          patient_phone?: string | null
          preferred_dates?: string | null
          prognosis?: string | null
          special_requirements?: string | null
          staff_notes?: string | null
          status?: string
          submitted_at?: string | null
          submitter_id?: string | null
          submitter_name?: string | null
          submitter_role?: string | null
          submitter_type?: string | null
          treating_institution?: string | null
          treating_physician?: string | null
          updated_at?: string
          wish_description?: string | null
          wish_priority?: string | null
          wish_type?: string | null
        }
        Relationships: []
      }
      zapier_settings: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          setting_key: string
          updated_at: string
          webhook_url: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          setting_key: string
          updated_at?: string
          webhook_url: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          setting_key?: string
          updated_at?: string
          webhook_url?: string
        }
        Relationships: []
      }
    }
    Views: {
      audit_logs_view: {
        Row: {
          action: string | null
          changed_fields: string[] | null
          created_at: string | null
          id: string | null
          new_data: Json | null
          old_data: Json | null
          record_id: string | null
          table_name: string | null
          user_email: string | null
        }
        Insert: {
          action?: string | null
          changed_fields?: string[] | null
          created_at?: string | null
          id?: string | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name?: string | null
          user_email?: string | null
        }
        Update: {
          action?: string | null
          changed_fields?: string[] | null
          created_at?: string | null
          id?: string | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name?: string | null
          user_email?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      check_rate_limit: {
        Args: {
          _form_type: string
          _max_submissions?: number
          _time_window_hours?: number
          _user_identifier: string
        }
        Returns: boolean
      }
      cleanup_old_submission_logs: { Args: never; Returns: undefined }
      create_application_form: {
        Args: { _application_id: string; _form_type: string; _status?: string }
        Returns: string
      }
      get_application_forms_by_app_id: {
        Args: { _application_id: string }
        Returns: {
          application_id: string
          completed_at: string | null
          created_at: string
          file_url: string | null
          form_data: Json | null
          form_type: string
          id: string
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "application_forms"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_master_contacts_stats: {
        Args: {
          _relationship_type?: string
          _search?: string
          _source_system?: string
        }
        Returns: {
          donors_count: number
          organizations_count: number
          total_count: number
          with_email_count: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_regional_coordinator: {
        Args: {
          _region: Database["public"]["Enums"]["region_type"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      log_form_submission: {
        Args: { _form_type: string; _user_identifier: string }
        Returns: undefined
      }
      map_region_name_to_enum: {
        Args: { region_name: string }
        Returns: Database["public"]["Enums"]["region_type"]
      }
      map_volunteer_type_to_specialty: {
        Args: { vol_type: string }
        Returns: Database["public"]["Enums"]["specialty_type"]
      }
      update_ambulance_tracking: {
        Args: {
          _ambulance_notes?: string
          _ambulance_updated_by?: string
          _driver_name?: string
          _driver_phone?: string
          _request_id: string
          _status?: string
        }
        Returns: boolean
      }
      update_application_form_status: {
        Args: {
          _application_id: string
          _file_url?: string
          _form_type: string
          _status: string
        }
        Returns: boolean
      }
      verify_pwa_install_code: { Args: { code: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "staff" | "viewer"
      case_status: "new" | "in_progress" | "resolved" | "closed"
      consent_status: "unknown" | "pending" | "consented" | "not_consented"
      contact_category:
        | "master"
        | "international"
        | "christian"
        | "local_authorities"
        | "partner_organizations"
        | "insurance_csr"
        | "pharma_csr"
        | "volunteer_coordinators"
        | "ambassador_1"
        | "ambassador_2"
        | "board_directors"
        | "advisory_board"
        | "association_members"
        | "volunteers_list"
        | "donors_local"
        | "donors_inkind"
        | "ben_list"
        | "municipal_coordinators"
        | "collaborations"
        | "suppliers"
        | "miscellaneous"
        | "donors_international"
        | "newsletter_subscribers"
        | "external_relations"
        | "patient_families"
        | "patients_contacts"
        | "wish_requesters"
        | "family_escorts"
        | "avgol"
        | "clalit"
        | "delta_lps"
      donor_status:
        | "prospect"
        | "active"
        | "lapsed"
        | "major"
        | "legacy"
        | "not_a_donor"
      engagement_level: "low" | "medium" | "high" | "champion"
      event_status:
        | "waiting_assignment"
        | "assigned"
        | "awaiting_family_approval"
        | "approved"
        | "completed"
        | "cancelled"
      event_type:
        | "last_wish"
        | "welfare_activity"
        | "visit"
        | "emotional_therapy"
        | "paramedical_therapy"
        | "other"
      giving_capacity: "low" | "medium" | "high" | "major"
      region_type:
        | "north"
        | "center"
        | "south"
        | "jerusalem"
        | "haifa"
        | "sharon"
      relationship_type:
        | "family"
        | "friend"
        | "donor"
        | "healthcare"
        | "partner"
        | "volunteer"
        | "vendor"
        | "church"
        | "foundation"
        | "network"
        | "other"
      sentiment_type: "positive" | "neutral" | "negative" | "urgent"
      service_category:
        | "palliative_care"
        | "moments_of_light"
        | "memory_journey"
        | "volunteers"
        | "donations"
        | "patient_info"
        | "family_info"
        | "general"
      source_system:
        | "outlook"
        | "google_contacts"
        | "linkedin"
        | "excel_manual"
        | "church_list"
        | "foundation_list"
        | "other"
        | "salesforce"
      specialty_type:
        | "social_worker"
        | "psychologist"
        | "manicurist"
        | "hairdresser"
        | "musician"
        | "driver"
        | "doctor"
        | "lawyer"
        | "therapist"
        | "other"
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
      app_role: ["admin", "staff", "viewer"],
      case_status: ["new", "in_progress", "resolved", "closed"],
      consent_status: ["unknown", "pending", "consented", "not_consented"],
      contact_category: [
        "master",
        "international",
        "christian",
        "local_authorities",
        "partner_organizations",
        "insurance_csr",
        "pharma_csr",
        "volunteer_coordinators",
        "ambassador_1",
        "ambassador_2",
        "board_directors",
        "advisory_board",
        "association_members",
        "volunteers_list",
        "donors_local",
        "donors_inkind",
        "ben_list",
        "municipal_coordinators",
        "collaborations",
        "suppliers",
        "miscellaneous",
        "donors_international",
        "newsletter_subscribers",
        "external_relations",
        "patient_families",
        "patients_contacts",
        "wish_requesters",
        "family_escorts",
        "avgol",
        "clalit",
        "delta_lps",
      ],
      donor_status: [
        "prospect",
        "active",
        "lapsed",
        "major",
        "legacy",
        "not_a_donor",
      ],
      engagement_level: ["low", "medium", "high", "champion"],
      event_status: [
        "waiting_assignment",
        "assigned",
        "awaiting_family_approval",
        "approved",
        "completed",
        "cancelled",
      ],
      event_type: [
        "last_wish",
        "welfare_activity",
        "visit",
        "emotional_therapy",
        "paramedical_therapy",
        "other",
      ],
      giving_capacity: ["low", "medium", "high", "major"],
      region_type: ["north", "center", "south", "jerusalem", "haifa", "sharon"],
      relationship_type: [
        "family",
        "friend",
        "donor",
        "healthcare",
        "partner",
        "volunteer",
        "vendor",
        "church",
        "foundation",
        "network",
        "other",
      ],
      sentiment_type: ["positive", "neutral", "negative", "urgent"],
      service_category: [
        "palliative_care",
        "moments_of_light",
        "memory_journey",
        "volunteers",
        "donations",
        "patient_info",
        "family_info",
        "general",
      ],
      source_system: [
        "outlook",
        "google_contacts",
        "linkedin",
        "excel_manual",
        "church_list",
        "foundation_list",
        "other",
        "salesforce",
      ],
      specialty_type: [
        "social_worker",
        "psychologist",
        "manicurist",
        "hairdresser",
        "musician",
        "driver",
        "doctor",
        "lawyer",
        "therapist",
        "other",
      ],
    },
  },
} as const
