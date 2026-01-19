# ProblemHunt 🎯

**Product Hunt, but for Problems.**

ProblemHunt is a community-driven platform where people share, discuss, and upvote the problems they face in their daily lives or work. It's designed to be the ultimate source of inspiration for makers, developers, and entrepreneurs looking for meaningful "side projects" or startup ideas.

## Why?
Most ideas fail because they don't solve a real problem. By flipping the script—starting with the problem instead of the solution—we help builders focus on what actually matters. 

Inspired by [this tweet on X](https://x.com/benln/status/2012918294378844351?s=20).

## Features
- **🕵️‍♀️ Browse Problems**: Discover a curated feed of real-world problems.
- **🗳 Upvote & Rank**: Community-driven ranking to highlight the most pressing issues.
- **💬 Discuss**: Comment sections to validate problems and brainstorm solutions.
- **🔐 Magic Link Auth**: Seamless login experience powered by Supabase.
- **✨ Premium UI**: Beautiful, dark-themed interface with glassmorphism effects.

## Tech Stack
- **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS (Variables, Flexbox/Grid, Responsive)
- **Backend/DB**: [Supabase](https://supabase.com/) (PostgreSQL, Auth, Real-time)
- **Deployment**: [Vercel](https://vercel.com/)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)

### Screenshots

<img width="1698" height="968" alt="image" src="https://github.com/user-attachments/assets/2a2d74be-fc8a-420e-915a-92c39a5b50bb" />
<img width="1698" height="968" alt="image" src="https://github.com/user-attachments/assets/633b391d-beb7-4a18-8fcd-0e3ff701f256" />
<img width="1698" height="968" alt="image" src="https://github.com/user-attachments/assets/1b5b47d7-2215-4bc7-8da1-7f4dcdc4448c" />
<img width="1698" height="1013" alt="image" src="https://github.com/user-attachments/assets/a67db0be-8a76-40c2-9a7b-5f2ba02f3957" />
<img width="1698" height="995" alt="image" src="https://github.com/user-attachments/assets/30731024-40c7-4df6-bc6f-3e06071340c3" />


## Getting Started

### Prerequisites
- Node.js (v16+)
- A Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/harishkotra/problemhunt.git
   cd problemhunt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run Locally**
   ```bash
   npm run dev
   ```

## Contributing
We love contributions! Here's how you can help:

1. Fork the repo.
2. Create your feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.
