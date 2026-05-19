export interface Tenant {
  id: string;
  name: string;
  league: "AFL" | "NRL";
  created_at: string;
}

export interface SponsorshipDeal {
  id: string;
  tenant_id: string;
  sponsor_name: string;
  value: number;
  start_date: string;
  end_date: string;
  status: "active" | "expired" | "pending";
}

export interface FanEngagementEvent {
  id: string;
  tenant_id: string;
  deal_id: string;
  event_type: string;
  reach: number;
  impressions: number;
  occurred_at: string;
}
