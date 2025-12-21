export interface Database {
  public: {
    Tables: {
      form_templates: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          fields: FormField[];
          created_at: string;
          updated_at: string;
          user_id: string | null;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          fields?: FormField[];
          created_at?: string;
          updated_at?: string;
          user_id?: string | null;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          fields?: FormField[];
          created_at?: string;
          updated_at?: string;
          user_id?: string | null;
        };
      };
      form_submissions: {
        Row: {
          id: string;
          form_template_id: string;
          data: Record<string, unknown>;
          created_at: string;
          user_id: string | null;
        };
        Insert: {
          id?: string;
          form_template_id: string;
          data?: Record<string, unknown>;
          created_at?: string;
          user_id?: string | null;
        };
        Update: {
          id?: string;
          form_template_id?: string;
          data?: Record<string, unknown>;
          created_at?: string;
          user_id?: string | null;
        };
      };
    };
  };
}

export type FormFieldType = 'text' | 'email' | 'number' | 'textarea' | 'select' | 'date' | 'checkbox' | 'password' | 'file' | 'radio';

export interface FormField {
  id: string;
  type: FormFieldType;
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  fileConfig?: {
    acceptedTypes?: string[];
    maxSize?: number; // in MB
    multiple?: boolean;
  };
}
