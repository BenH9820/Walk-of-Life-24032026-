/**
 * Secure service layer for application_forms operations.
 * Implements application-level access control as defense-in-depth.
 */

import { supabase } from '@/integrations/supabase/client';

interface FormRecord {
  application_id: string;
  form_type: string;
  status: string;
  completed_at?: string | null;
  file_url?: string | null;
  form_data?: Record<string, unknown> | null;
}

/**
 * Validates that the caller has access to the application.
 * Access is granted if:
 * 1. The application belongs to the current session (stored in localStorage)
 * 2. The caller is authenticated staff/admin
 */
async function validateApplicationAccess(applicationId: string): Promise<boolean> {
  // Check if this is the user's own application (stored locally)
  const storedAppId = localStorage.getItem('wishApplicationId');
  if (storedAppId === applicationId) {
    // Verify the application exists and is in a valid state
    const { data: app, error } = await supabase
      .from('wish_applications')
      .select('id, status')
      .eq('id', applicationId)
      .single();
    
    if (error || !app) return false;
    
    // Only allow access to draft/submitted/pending applications
    const allowedStatuses = ['draft', 'submitted', 'pending'];
    return allowedStatuses.includes(app.status);
  }

  // Check if user is authenticated staff
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { data: roles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id);
    
    if (roles?.some(r => r.role === 'admin' || r.role === 'staff')) {
      return true;
    }
  }

  return false;
}

/**
 * Securely fetches application forms for a given application ID.
 */
export async function getApplicationForms(applicationId: string) {
  const hasAccess = await validateApplicationAccess(applicationId);
  if (!hasAccess) {
    throw new Error('Access denied: You do not have permission to view these forms.');
  }

  // Use security definer function for non-staff access
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { data, error } = await supabase
      .from('application_forms')
      .select('*')
      .eq('application_id', applicationId);
    if (error) throw error;
    return data;
  }

  // For public access, use RPC
  const { data, error } = await supabase.rpc('get_application_forms_by_app_id', {
    _application_id: applicationId,
  });
  if (error) throw error;
  return data;
}

/**
 * Securely creates initial form records for an application.
 */
export async function createInitialForms(applicationId: string) {
  const hasAccess = await validateApplicationAccess(applicationId);
  if (!hasAccess) {
    throw new Error('Access denied: You do not have permission to create forms.');
  }

  const formTypes = ['patient_consent', 'doctor_approval', 'power_of_attorney'];
  
  for (const formType of formTypes) {
    const { error } = await supabase.rpc('create_application_form', {
      _application_id: applicationId,
      _form_type: formType,
      _status: 'not_started',
    });
    // Ignore "already exists" errors
    if (error && !error.message.includes('already exists')) throw error;
  }
}

/**
 * Securely updates a form's status.
 */
export async function updateFormStatus(
  applicationId: string,
  formType: string,
  status: string,
  fileUrl?: string
) {
  const hasAccess = await validateApplicationAccess(applicationId);
  if (!hasAccess) {
    throw new Error('Access denied: You do not have permission to update this form.');
  }

  // Validate form type
  const validFormTypes = ['patient_consent', 'doctor_approval', 'power_of_attorney'];
  if (!validFormTypes.includes(formType)) {
    throw new Error('Invalid form type.');
  }

  // Validate status
  const validStatuses = ['not_started', 'in_progress', 'completed'];
  if (!validStatuses.includes(status)) {
    throw new Error('Invalid status.');
  }

  const { error } = await supabase
    .from('application_forms')
    .update({
      status,
      completed_at: status === 'completed' ? new Date().toISOString() : null,
      file_url: fileUrl || null,
    })
    .eq('application_id', applicationId)
    .eq('form_type', formType);

  if (error) throw error;
}
