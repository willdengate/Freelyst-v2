-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- ============================================
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  user_type TEXT NOT NULL DEFAULT 'freelancer' CHECK (user_type IN ('freelancer', 'client', 'both')),
  bio TEXT,
  location TEXT,
  website TEXT,
  phone TEXT,
  member_since TIMESTAMPTZ DEFAULT NOW(),
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- FREELANCER PROFILES TABLE
-- ============================================
CREATE TABLE freelancer_profiles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE NOT NULL,
  headline TEXT,
  hourly_rate NUMERIC(10,2),
  availability TEXT DEFAULT 'available' CHECK (availability IN ('available', 'busy', 'unavailable')),
  experience_level TEXT DEFAULT 'intermediate' CHECK (experience_level IN ('entry', 'intermediate', 'expert')),
  total_earned NUMERIC(12,2) DEFAULT 0,
  jobs_completed INTEGER DEFAULT 0,
  response_time TEXT DEFAULT '< 1 hour',
  rating NUMERIC(3,2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  top_rated BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SKILLS TABLE
-- ============================================
CREATE TABLE skills (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- FREELANCER SKILLS (junction)
-- ============================================
CREATE TABLE freelancer_skills (
  freelancer_id UUID REFERENCES freelancer_profiles(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  PRIMARY KEY (freelancer_id, skill_id)
);

-- ============================================
-- PORTFOLIO ITEMS
-- ============================================
CREATE TABLE portfolio_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  freelancer_id UUID REFERENCES freelancer_profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  project_url TEXT,
  tags TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- JOB CATEGORIES
-- ============================================
CREATE TABLE job_categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  icon TEXT,
  description TEXT,
  job_count INTEGER DEFAULT 0
);

-- ============================================
-- JOBS / PROJECTS TABLE
-- ============================================
CREATE TABLE jobs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  client_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category_id UUID REFERENCES job_categories(id),
  budget_type TEXT NOT NULL DEFAULT 'fixed' CHECK (budget_type IN ('fixed', 'hourly')),
  budget_min NUMERIC(10,2),
  budget_max NUMERIC(10,2),
  duration TEXT,
  experience_level TEXT DEFAULT 'intermediate' CHECK (experience_level IN ('entry', 'intermediate', 'expert')),
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'completed', 'cancelled', 'paused')),
  skills_required TEXT[],
  location_type TEXT DEFAULT 'remote' CHECK (location_type IN ('remote', 'onsite', 'hybrid')),
  location TEXT,
  proposal_count INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- PROPOSALS / BIDS
-- ============================================
CREATE TABLE proposals (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE NOT NULL,
  freelancer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  cover_letter TEXT NOT NULL,
  bid_amount NUMERIC(10,2) NOT NULL,
  delivery_time TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'shortlisted', 'accepted', 'rejected', 'withdrawn')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (job_id, freelancer_id)
);

-- ============================================
-- CONTRACTS
-- ============================================
CREATE TABLE contracts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE NOT NULL,
  proposal_id UUID REFERENCES proposals(id),
  client_id UUID REFERENCES profiles(id) NOT NULL,
  freelancer_id UUID REFERENCES profiles(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  amount NUMERIC(10,2) NOT NULL,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled', 'disputed', 'paused')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- MESSAGES
-- ============================================
CREATE TABLE conversations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  participant_1 UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  participant_2 UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  job_id UUID REFERENCES jobs(id),
  last_message TEXT,
  last_message_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (participant_1, participant_2)
);

CREATE TABLE messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- REVIEWS
-- ============================================
CREATE TABLE reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE NOT NULL,
  reviewer_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  reviewee_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  review_type TEXT NOT NULL CHECK (review_type IN ('client_to_freelancer', 'freelancer_to_client')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (contract_id, reviewer_id)
);

-- ============================================
-- SAVED JOBS (bookmarks)
-- ============================================
CREATE TABLE saved_jobs (
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, job_id)
);

-- ============================================
-- NOTIFICATIONS
-- ============================================
CREATE TABLE notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('proposal', 'message', 'contract', 'review', 'payment', 'system')),
  is_read BOOLEAN DEFAULT FALSE,
  link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- SEED DATA - Skills
-- ============================================
INSERT INTO skills (name, category) VALUES
('React', 'Frontend'),('Next.js', 'Frontend'),('Vue.js', 'Frontend'),('Angular', 'Frontend'),
('TypeScript', 'Frontend'),('JavaScript', 'Frontend'),('HTML/CSS', 'Frontend'),('Tailwind CSS', 'Frontend'),
('Node.js', 'Backend'),('Python', 'Backend'),('PHP', 'Backend'),('Ruby on Rails', 'Backend'),
('Django', 'Backend'),('FastAPI', 'Backend'),('PostgreSQL', 'Database'),('MySQL', 'Database'),
('MongoDB', 'Database'),('Redis', 'Database'),('AWS', 'DevOps'),('Docker', 'DevOps'),
('Kubernetes', 'DevOps'),('CI/CD', 'DevOps'),('Figma', 'Design'),('Adobe XD', 'Design'),
('Photoshop', 'Design'),('Illustrator', 'Design'),('UI/UX Design', 'Design'),('Logo Design', 'Design'),
('SEO', 'Marketing'),('Google Ads', 'Marketing'),('Social Media', 'Marketing'),('Content Writing', 'Writing'),
('Copywriting', 'Writing'),('Technical Writing', 'Writing'),('WordPress', 'CMS'),('Shopify', 'CMS'),
('Video Editing', 'Video'),('Animation', 'Video'),('iOS Development', 'Mobile'),('Android Development', 'Mobile'),
('React Native', 'Mobile'),('Flutter', 'Mobile'),('Data Science', 'Data'),('Machine Learning', 'Data'),
('Blockchain', 'Web3'),('Smart Contracts', 'Web3');

-- ============================================
-- SEED DATA - Job Categories
-- ============================================
INSERT INTO job_categories (name, icon, description) VALUES
('Web Development', '💻', 'Frontend, backend, and full-stack web projects'),
('Mobile Development', '📱', 'iOS, Android and cross-platform apps'),
('Design & Creative', '🎨', 'UI/UX, graphic design, branding'),
('Writing & Content', '✍️', 'Copywriting, blogging, technical writing'),
('Digital Marketing', '📈', 'SEO, PPC, social media, email campaigns'),
('Data & Analytics', '📊', 'Data science, ML, business intelligence'),
('DevOps & Cloud', '☁️', 'Infrastructure, CI/CD, cloud services'),
('Video & Animation', '🎬', 'Video editing, motion graphics, animation'),
('Finance & Accounting', '💰', 'Bookkeeping, tax, financial analysis'),
('Admin & Support', '🖥️', 'Virtual assistant, data entry, customer support');

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE freelancer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE freelancer_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: public read, own write
CREATE POLICY "Profiles are publicly readable" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Freelancer profiles: public read, own write
CREATE POLICY "Freelancer profiles are publicly readable" ON freelancer_profiles FOR SELECT USING (true);
CREATE POLICY "Freelancers can manage own profile" ON freelancer_profiles FOR ALL USING (auth.uid() = user_id);

-- Freelancer skills: public read, own write
CREATE POLICY "Freelancer skills are publicly readable" ON freelancer_skills FOR SELECT USING (true);
CREATE POLICY "Freelancers can manage own skills" ON freelancer_skills FOR ALL USING (
  auth.uid() = (SELECT user_id FROM freelancer_profiles WHERE id = freelancer_id)
);

-- Portfolio: public read, own write
CREATE POLICY "Portfolio items are publicly readable" ON portfolio_items FOR SELECT USING (true);
CREATE POLICY "Freelancers can manage own portfolio" ON portfolio_items FOR ALL USING (
  auth.uid() = (SELECT user_id FROM freelancer_profiles WHERE id = freelancer_id)
);

-- Jobs: public read, client write
CREATE POLICY "Jobs are publicly readable" ON jobs FOR SELECT USING (true);
CREATE POLICY "Clients can create jobs" ON jobs FOR INSERT WITH CHECK (auth.uid() = client_id);
CREATE POLICY "Clients can update own jobs" ON jobs FOR UPDATE USING (auth.uid() = client_id);
CREATE POLICY "Clients can delete own jobs" ON jobs FOR DELETE USING (auth.uid() = client_id);

-- Proposals: own access
CREATE POLICY "Freelancers can view own proposals" ON proposals FOR SELECT USING (
  auth.uid() = freelancer_id OR
  auth.uid() = (SELECT client_id FROM jobs WHERE id = job_id)
);
CREATE POLICY "Freelancers can create proposals" ON proposals FOR INSERT WITH CHECK (auth.uid() = freelancer_id);
CREATE POLICY "Freelancers can update own proposals" ON proposals FOR UPDATE USING (auth.uid() = freelancer_id);

-- Contracts: participant access
CREATE POLICY "Contract participants can view" ON contracts FOR SELECT USING (
  auth.uid() = client_id OR auth.uid() = freelancer_id
);
CREATE POLICY "Clients can create contracts" ON contracts FOR INSERT WITH CHECK (auth.uid() = client_id);
CREATE POLICY "Contract participants can update" ON contracts FOR UPDATE USING (
  auth.uid() = client_id OR auth.uid() = freelancer_id
);

-- Conversations: participant access
CREATE POLICY "Conversation participants can view" ON conversations FOR SELECT USING (
  auth.uid() = participant_1 OR auth.uid() = participant_2
);
CREATE POLICY "Users can create conversations" ON conversations FOR INSERT WITH CHECK (
  auth.uid() = participant_1 OR auth.uid() = participant_2
);
CREATE POLICY "Participants can update conversations" ON conversations FOR UPDATE USING (
  auth.uid() = participant_1 OR auth.uid() = participant_2
);

-- Messages: conversation participant access
CREATE POLICY "Conversation participants can view messages" ON messages FOR SELECT USING (
  auth.uid() = (SELECT participant_1 FROM conversations WHERE id = conversation_id) OR
  auth.uid() = (SELECT participant_2 FROM conversations WHERE id = conversation_id)
);
CREATE POLICY "Users can send messages" ON messages FOR INSERT WITH CHECK (auth.uid() = sender_id);
CREATE POLICY "Users can update own messages" ON messages FOR UPDATE USING (auth.uid() = sender_id);

-- Reviews: public read, own write
CREATE POLICY "Reviews are publicly readable" ON reviews FOR SELECT USING (true);
CREATE POLICY "Users can create reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- Saved jobs
CREATE POLICY "Users can view own saved jobs" ON saved_jobs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can save jobs" ON saved_jobs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can unsave jobs" ON saved_jobs FOR DELETE USING (auth.uid() = user_id);

-- Notifications
CREATE POLICY "Users can view own notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "System can insert notifications" ON notifications FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own notifications" ON notifications FOR UPDATE USING (auth.uid() = user_id);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_proposals_updated_at BEFORE UPDATE ON proposals FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_contracts_updated_at BEFORE UPDATE ON contracts FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Update job proposal count
CREATE OR REPLACE FUNCTION update_proposal_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE jobs SET proposal_count = proposal_count + 1 WHERE id = NEW.job_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE jobs SET proposal_count = proposal_count - 1 WHERE id = OLD.job_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER track_proposal_count
  AFTER INSERT OR DELETE ON proposals
  FOR EACH ROW EXECUTE FUNCTION update_proposal_count();

-- Update freelancer rating on new review
CREATE OR REPLACE FUNCTION update_freelancer_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE freelancer_profiles SET
    rating = (
      SELECT AVG(rating) FROM reviews
      WHERE reviewee_id = NEW.reviewee_id AND review_type = 'client_to_freelancer'
    ),
    review_count = (
      SELECT COUNT(*) FROM reviews
      WHERE reviewee_id = NEW.reviewee_id AND review_type = 'client_to_freelancer'
    )
  WHERE user_id = NEW.reviewee_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_new_review
  AFTER INSERT ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_freelancer_rating();

-- Update category job count
CREATE OR REPLACE FUNCTION update_category_job_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' AND NEW.category_id IS NOT NULL THEN
    UPDATE job_categories SET job_count = job_count + 1 WHERE id = NEW.category_id;
  ELSIF TG_OP = 'DELETE' AND OLD.category_id IS NOT NULL THEN
    UPDATE job_categories SET job_count = job_count - 1 WHERE id = OLD.category_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER track_category_job_count
  AFTER INSERT OR DELETE ON jobs
  FOR EACH ROW EXECUTE FUNCTION update_category_job_count();
