import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface DomainRequest {
  action: "list" | "verify" | "update" | "delete";
  domainId?: string;
  openTracking?: boolean;
  clickTracking?: boolean;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { action, domainId, openTracking, clickTracking }: DomainRequest = await req.json();

    console.log(`Performing domain action: ${action}`);

    let endpoint = "https://api.resend.com/domains";
    let method = "GET";
    let body = null;

    switch (action) {
      case "list":
        // Default endpoint and method
        break;
      
      case "verify":
        if (!domainId) {
          throw new Error("Domain ID is required for verification");
        }
        endpoint = `${endpoint}/${domainId}/verify`;
        method = "POST";
        break;
      
      case "update":
        if (!domainId) {
          throw new Error("Domain ID is required for update");
        }
        endpoint = `${endpoint}/${domainId}`;
        method = "PATCH";
        const updateBody: Record<string, boolean> = {};
        if (typeof openTracking === "boolean") updateBody.open_tracking = openTracking;
        if (typeof clickTracking === "boolean") updateBody.click_tracking = clickTracking;
        if (Object.keys(updateBody).length === 0) {
          throw new Error("At least one tracking setting must be provided");
        }
        console.log("Update body:", JSON.stringify(updateBody));
        body = JSON.stringify(updateBody);
        break;
      
      case "delete":
        if (!domainId) {
          throw new Error("Domain ID is required for deletion");
        }
        endpoint = `${endpoint}/${domainId}`;
        method = "DELETE";
        break;
      
      default:
        throw new Error(`Unknown action: ${action}`);
    }

    const response = await fetch(endpoint, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Resend API error:", errorText);
      throw new Error(`Failed to ${action} domain: ${errorText}`);
    }

    const result = await response.json();
    console.log(`Domain ${action} successful:`, result);

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in resend-domain-management function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
