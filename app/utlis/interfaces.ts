// utils/interfaces.ts
export interface User {
    id: string;
    name: string;
    email: string;
    photo: string;
    provider: string;
    total_tasks: number;
    completed_tasks: number;
    preferences: {
        task_generation_notifications: boolean;
        notify_prompt: boolean;
        prompt_period: string | null; // "one_day", "one_week", "two_weeks"
        overdue_task_notifications: boolean;
        theme: string; // "light" | "dark"
    };
    timezone: string; 
}



export interface UserFormData {
    name: string;
    oldpassword: string;
    newpassword: string;
    preferences: {
        task_generation_notifications: boolean;
        notify_prompt: boolean;
        prompt_period: string | null;
        overdue_task_notifications: boolean;
        theme: string;
    };
    timezone: string;
    photo?: File | null;
    photoUrl?: string | null;
}

export interface Asset {
    id: number;
    name: string;
    category: string;
    subcategory?: string;
    manufacturer?: string;
    model?: string;
    subcategory_id?: number;
    serial_number?: string;
    location?: string;
    asset_type_id?: number;
    purchase_date?: string | null;
    warranty_expiry?: string | null;
    status?: string;
    photo_url?: string | null;
    notes?: string | null;
    user_id?: number | null;
    last_completed_task_name?: string | null;
    last_completed_task_date?: string | null;
    next_upcoming_task_name?: string | null;
    next_upcoming_task_date?: string | null;
    pending_tasks_count?: number;
    completed_tasks_count?: number;
    overdue_tasks_count?: number;
    total_scheduled_tasks?: number;
    created_at?: string;
    updated_at?: string;
}


export interface ScheduleFormData {
  name: string;
  linked_asset: Asset | null;
  task_category: TaskCategorySummary | null;
  suggested_task: SuggestedTask | null;
  frequency: string;
  start_date: string;
  end_date: string;
  status: "active" | "inactive";
  notes: string;
}


export interface TaskFormData {
    asset_id: number | null,
    task_name: string,
    scheduled_date: string,
    status: string,
    notes: string,
}

export interface Schedule {
    id: number;
    asset_id: number;
    asset_model: string;
    schedule_name: string;
    frequency: string;
    start_date: string | null;  // ISO string (can be null)
    end_date: string | null;
    standard_value: string | null;
    notes: string;
    created_at: string;
    updated_at: string;
    status: string;
    user_id: number;
    asset_name: string;
}

export interface Task {
    id: number;
    asset_id: number;
    asset_name?: string;
    asset_model: string;
    schedule_id?: number;
    task_name: string;
    scheduled_date: string;
    completed_date?: string;
    status: "active" | "overdue" | "completed" | "skipped";
    notes?: string;
    updated_at: string;
}


export interface AssetCategory {
    id: number;
    name: string;
}

export interface TaskCategorySummary {
  id: number;
  name: string;
  task_count?: number;
}

export interface SuggestedTask {
  id?: number;
  asset_type_id?: number;
  task_category_id: number;
  name: string;
  standard_value?: string | null;
  unit?: string | null;
  remarks?: string | null;
  created_at?: string | null;   // ISO date string
  updated_at?: string | null;   // ISO date string
}
