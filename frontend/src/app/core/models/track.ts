/**
 * Shared Track model for the app.
 * Keep properties optional for templates and demo data.
 */
export interface Track {
  id?: string;
  title?: string;
  artist?: string;
  album?: string;
  coverUrl?: string;
  art?: string;
  src?: string;
}
