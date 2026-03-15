-- Create tables
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  logo_url TEXT,
  brand_color TEXT DEFAULT '#000000',
  portal_slug TEXT UNIQUE,
  storage_used BIGINT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  freelancer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  freelancer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  share_token TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE files (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  size_bytes BIGINT DEFAULT 0,
  download_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  invoice_number TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  due_date DATE,
  line_items JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE updates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT,
  type TEXT DEFAULT 'update',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE feedback (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  file_id UUID REFERENCES files(id) ON DELETE SET NULL,
  client_name TEXT NOT NULL,
  body TEXT NOT NULL,
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  payload JSONB,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE files ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Profiles: Users can read/update their own profile
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Clients: Freelancers own their clients
CREATE POLICY "Freelancers own clients" ON clients FOR ALL USING (auth.uid() = freelancer_id);

-- Projects: Freelancers own projects. Public can read via share_token (handled by backend or anon policy)
CREATE POLICY "Freelancers own projects" ON projects FOR ALL USING (auth.uid() = freelancer_id);
CREATE POLICY "Public can read projects" ON projects FOR SELECT USING (true); -- Filtered in app by share_token

-- Files: Freelancers own files. Public can read.
CREATE POLICY "Freelancers own files" ON files FOR ALL USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = files.project_id AND projects.freelancer_id = auth.uid())
);
CREATE POLICY "Public can read files" ON files FOR SELECT USING (true);

-- Invoices: Freelancers own invoices. Public can read.
CREATE POLICY "Freelancers own invoices" ON invoices FOR ALL USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = invoices.project_id AND projects.freelancer_id = auth.uid())
);
CREATE POLICY "Public can read invoices" ON invoices FOR SELECT USING (true);

-- Updates: Freelancers own updates. Public can read.
CREATE POLICY "Freelancers own updates" ON updates FOR ALL USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = updates.project_id AND projects.freelancer_id = auth.uid())
);
CREATE POLICY "Public can read updates" ON updates FOR SELECT USING (true);

-- Feedback: Freelancers own feedback. Public can insert.
CREATE POLICY "Freelancers own feedback" ON feedback FOR ALL USING (
  EXISTS (SELECT 1 FROM projects WHERE projects.id = feedback.project_id AND projects.freelancer_id = auth.uid())
);
CREATE POLICY "Public can insert feedback" ON feedback FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can read feedback" ON feedback FOR SELECT USING (true);

-- Notifications: Users own notifications
CREATE POLICY "Users own notifications" ON notifications FOR ALL USING (auth.uid() = user_id);
