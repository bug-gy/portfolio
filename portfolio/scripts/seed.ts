import 'dotenv/config';
import { connectDB } from '@/lib/mongodb';
import { Project } from '@/models/Project';
import { Experience } from '@/models/Experience';
import { About } from '@/models/About';
import { BlogPost } from '@/models/BlogPost';
import { User } from '@/models/User';
import bcrypt from 'bcryptjs';
import { PLACEHOLDER } from '@/lib/constants';

async function seed() {
  const force = process.argv.includes('--force');

  console.log('🌱 Seeding database...\n');

  await connectDB();
  console.log('📦 Connected to MongoDB\n');

  // Clear existing data if --force
  if (force) {
    console.log('⚠️  Force mode: Clearing existing data...');
    await Promise.all([
      Project.deleteMany({}),
      Experience.deleteMany({}),
      About.deleteMany({}),
      BlogPost.deleteMany({}),
      User.deleteMany({}),
    ]);
    console.log('✅ Existing data cleared\n');
  }

  // 1. Admin User
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@portfolio.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const existingUser = await User.findOne({ email: adminEmail });

  if (!existingUser || force) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    if (existingUser && force) {
      await User.updateOne({ email: adminEmail }, { passwordHash });
    } else {
      await User.create({ email: adminEmail, passwordHash, role: 'admin' });
    }
    console.log(`👤 Admin user: ${adminEmail} / ${adminPassword}\n`);
  }

  // 2. About / Profile
  const existingAbout = await About.findOne();
  if (!existingAbout || force) {
    if (existingAbout && force) await About.deleteMany({});
    await About.create({
      name: PLACEHOLDER.name,
      title: PLACEHOLDER.title,
      tagline: PLACEHOLDER.tagline,
      bio: PLACEHOLDER.bio,
      email: PLACEHOLDER.email,
      phone: PLACEHOLDER.phone,
      location: PLACEHOLDER.location,
      profileImage: '/images/placeholder-profile.jpg',
      resumeFilename: PLACEHOLDER.resumeFilename,
      skills: PLACEHOLDER.skills,
      interests: PLACEHOLDER.interests,
      socials: PLACEHOLDER.socials,
    });
    console.log('👤 About section created\n');
  }

  // 3. Projects
  const projectCount = await Project.countDocuments();
  if (projectCount === 0 || force) {
    if (force) await Project.deleteMany({});
    const projects = PLACEHOLDER.projects.map((p, i) => ({
      ...p,
      imageUrl: `/images/project-placeholder-${i + 1}.jpg`,
      order: i,
    }));
    await Project.insertMany(projects);
    console.log(`📁 ${projects.length} projects created\n`);
  }

  // 4. Experience
  const expCount = await Experience.countDocuments();
  if (expCount === 0 || force) {
    if (force) await Experience.deleteMany({});
    const experiences = PLACEHOLDER.experience.map((e, i) => ({
      company: e.company,
      role: e.role,
      duration: e.duration,
      description: e.description,
      technologies: e.technologies,
      startDate: new Date('2024-09-01'),
      endDate: null,
      order: i,
    }));
    await Experience.insertMany(experiences);
    console.log(`💼 ${experiences.length} experiences created\n`);
  }

  // 5. Blog Posts
  const blogCount = await BlogPost.countDocuments();
  if (blogCount === 0 || force) {
    if (force) await BlogPost.deleteMany({});
    const posts = PLACEHOLDER.blogPosts.map((p, i) => ({
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content: p.content,
      coverImage: `/images/blog-placeholder-${i + 1}.jpg`,
      tags: p.tags,
      published: p.published,
      publishedAt: new Date(Date.now() - i * 7 * 24 * 60 * 60 * 1000), // weekly intervals
    }));
    await BlogPost.insertMany(posts);
    console.log(`📝 ${posts.length} blog posts created\n`);
  }

  console.log('✅ Seeding complete!\n');
  console.log('📋 Summary:');
  console.log(`  - Projects: ${await Project.countDocuments()}`);
  console.log(`  - Experience: ${await Experience.countDocuments()}`);
  console.log(`  - About: ${await About.countDocuments()}`);
  console.log(`  - Blog Posts: ${await BlogPost.countDocuments()}`);
  console.log(`  - Users: ${await User.countDocuments()}`);
  console.log('\n🎉 You can now run `npm run dev` to start!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
});
