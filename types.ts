
export type ClassOption = 'VIII' | 'IX SSC 2028' | 'X SSC 2027' | 'XI HSC 2027';
export type ShiftOption = 'Morning' | 'Day';

export interface RecruitData {
  full_name: string;
  student_class: ClassOption;
  section: string;
  shift: ShiftOption;
  facebook_id: string;
  contact_number: string;
  device_info: string;
  skills: string[];
  why_join: string;
}
