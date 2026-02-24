export interface User {
  id: string;
  username: string;
  display_name: string;
  bio: string;
  avatar_url: string;
  linkedin_url?: string;
  website_url?: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Work {
  id: string;
  user_id: string;
  title: string;
  description: string;
  content: string;
  format: 'writing' | 'image' | 'video' | 'design' | 'music';
  thumbnail_url: string;
  category_id: string;
  tags: string;
  views: number;
  created_at: string;
  display_name?: string;
  avatar_url?: string;
  category_name?: string;
  user_bio?: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  user_id: string;
  is_public: boolean;
  created_at: string;
}
