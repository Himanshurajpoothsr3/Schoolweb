require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const dns = require('dns');
if (process.env.NODE_ENV === 'development' || !process.env.NODE_ENV) {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
}
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Settings = require('../models/Settings');
const Teacher = require('../models/Teacher');
const Announcement = require('../models/Announcement');
const Gallery = require('../models/Gallery');
const Enquiry = require('../models/Enquiry');

const seedData = async () => {
  try {
    console.log('[SEED] Connecting to database to seed demo data...');
    
    // Clear existing data (except admin)
    await Settings.deleteMany({});
    await Teacher.deleteMany({});
    await Announcement.deleteMany({});
    await Gallery.deleteMany({});
    await Enquiry.deleteMany({});
    
    console.log('[SEED] Wiped existing collections.');

    // 1. Seed School Settings
    const defaultSettings = {
      schoolName: 'Oakridge International School',
      shortName: 'Oakridge',
      logoUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=400', // Premium emblem placeholder
      logoCloudinaryId: '',
      faviconUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=100',
      address: '452 Crestview Parkway, Academic Heights, New Delhi 110021',
      phone: '+91 11 4321 8765',
      email: 'admissions@oakridgeinternational.edu',
      emergencyNumber: '+91 98888 77777',
      mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.562013898124!2d77.22728987631522!3d28.613939075674393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5m2!1sen!2sin',
      workingHours: 'Monday - Friday: 7:30 AM - 2:30 PM, Saturday: 8:00 AM - 12:00 PM',
      principalName: 'Dr. Evelyn Sterling',
      principalMessage: 'Welcome to Oakridge International School. Over the last 15 years, Oakridge has stood as a beacon of academic leadership and global excellence. We believe in providing a holistic learning ecosystem that blends advanced STEM initiatives, creative visual arts, and elite athletic training. Our goal is to cultivate critical thinkers who lead with empathy, integrity, and global vision. We invite you to join our journey of educational leadership.',
      principalPhotoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600',
      principalPhotoCloudinaryId: '',
      aboutUs: 'Oakridge International School is an elite co-educational day school affiliated with CBSE and IB programs. Located on a sprawling 8-acre green campus, we provide modern classrooms, advanced robotics laboratories, an Olympic-size swimming pool, and dedicated performing arts theaters. Our curriculum is tailored to prepare young minds for international success.',
      history: 'Founded in 2011, Oakridge was established by the Global Education Trust with a vision to redefine school schooling. Beginning with a cohort of 150 students, the school has expanded to educate over 1,500 active learners. Oakridge alumni are currently pursuing research and business programs at top universities worldwide.',
      vision: 'To build a community of innovative scholars, creative leaders, and compassionate citizens who shape a sustainable global future.',
      mission: 'To provide adaptive technology-driven learning environments, maintain a low student-to-teacher ratio (12:1), encourage experiential learning, and establish strong civic values.',
      facebookUrl: 'https://facebook.com/oakridgeschool',
      twitterUrl: 'https://twitter.com/oakridgeschool',
      instagramUrl: 'https://instagram.com/oakridgeschool',
      youtubeUrl: 'https://youtube.com/oakridgeschool',
      themePrimaryColor: '#0f172a',
      themeSecondaryColor: '#2563eb',
      admissionsOpen: true
    };
    await Settings.create(defaultSettings);
    console.log('[SEED] Seeded school settings configuration.');

    // 2. Seed Faculty (Teachers)
    const teachers = [
      {
        name: 'Dr. Marcus Vance',
        designation: 'Head of Department - Science',
        subject: 'Physics',
        experience: '12+ Years',
        qualification: 'Ph.D. in Astrophysics (DU), B.Ed',
        description: 'Dr. Vance leads our advanced robotics and science club. He specializes in experimental quantum mechanics and interactive physics modules.',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600',
        photoCloudinaryId: '',
        displayOrder: 1
      },
      {
        name: 'Mrs. Sarah Jenkins',
        designation: 'Senior Faculty Member',
        subject: 'Mathematics',
        experience: '8+ Years',
        qualification: 'M.Sc. in Applied Mathematics (IIT Delhi)',
        description: 'Mrs. Jenkins employs adaptive learning techniques to make calculus and algebra engaging. She coaches students for the International Mathematical Olympiad.',
        photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600',
        photoCloudinaryId: '',
        displayOrder: 2
      },
      {
        name: 'Mr. David Kojo',
        designation: 'Director of Performing Arts',
        subject: 'Music & Drama',
        experience: '10+ Years',
        qualification: 'Master of Fine Arts (Trinity College London)',
        description: 'Mr. David coordinates the school orchestra, musical ensembles, and annual theater festivals, promoting self-confidence and artistic speech.',
        photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600',
        photoCloudinaryId: '',
        displayOrder: 3
      },
      {
        name: 'Dr. Ananya Roy',
        designation: 'Senior Lecturer',
        subject: 'English Literature',
        experience: '14+ Years',
        qualification: 'Ph.D. in English Literature (JNU)',
        description: 'Dr. Roy conducts creative writing workshops and handles the school debate society. She focuses on developing rich communication and critical text analysis.',
        photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600',
        photoCloudinaryId: '',
        displayOrder: 4
      }
    ];
    await Teacher.insertMany(teachers);
    console.log('[SEED] Seeded faculty (4 teachers).');

    // 3. Seed Announcements
    const announcements = [
      {
        cat: 'Admissions',
        date: 'July 2026',
        time: '09:00 AM',
        title: 'Admissions Open for Academic Session 2026-27',
        desc: 'Registration is now open for Kindergarten through Grade 11. Parents can download the prospectus or fill the inquiry form online. Limited vacancies available in STEM streams.',
        link: '/contact',
        linkText: 'Inquire Online',
        pinned: true,
        priority: 10
      },
      {
        cat: 'Academics',
        date: 'July 2026',
        time: '11:30 AM',
        title: 'National Robotics Competition - Oakridge Wins Gold',
        desc: 'We are proud to announce that the Oakridge High School robotics team won first prize at the National STEM Olympiad. Congratulations to all team members and mentors!',
        link: '#',
        linkText: 'Read Press Release',
        pinned: false,
        priority: 5
      },
      {
        cat: 'Events',
        date: 'August 2026',
        time: '10:00 AM',
        title: 'Annual Science and Technology Exhibition 2026',
        desc: 'Mark your calendars for our annual student innovation display. Over 100 research projects in bio-tech, green energy, and artificial intelligence will be presented.',
        link: '#',
        linkText: 'Schedule Details',
        pinned: true,
        priority: 8
      }
    ];
    await Announcement.insertMany(announcements);
    console.log('[SEED] Seeded default announcements (3 items).');

    // 4. Seed Gallery Images
    const images = [
      {
        url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800',
        cloudinary_id: 'seed_gallery_1',
        caption: 'Campus Quadrangle',
        sub: 'Modern architectural blocks and green lawns'
      },
      {
        url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800',
        cloudinary_id: 'seed_gallery_2',
        caption: 'Central Library',
        sub: 'Over 20,000 reference logs and individual study cubicles'
      },
      {
        url: 'https://images.unsplash.com/photo-1564069114553-7215e1ff1890?q=80&w=800',
        cloudinary_id: 'seed_gallery_3',
        caption: 'Chemistry Laboratory',
        sub: 'Advanced safety gears and research equipment'
      },
      {
        url: 'https://images.unsplash.com/photo-1580137189272-c9379f8864fd?q=80&w=800',
        cloudinary_id: 'seed_gallery_4',
        caption: 'Smart Classroom',
        sub: 'Interactive digital boards supporting hybrid modules'
      }
    ];
    await Gallery.insertMany(images);
    console.log('[SEED] Seeded photo gallery (4 items).');

    // 5. Seed Parent Enquiries
    const enquiries = [
      {
        studentName: 'Aarav Mehta',
        parentName: 'Rohan Mehta',
        phone: '+91 99999 88888',
        email: 'rohan@gmail.com',
        targetClass: 'Grade 9',
        message: 'I would like to inquire about the syllabus guidelines for Grade 9 CBSE admissions, hostel accommodation facilities, and fee payments schedule.',
        status: 'New'
      },
      {
        studentName: 'Priya Sharma',
        parentName: 'Anita Sharma',
        phone: '+91 98888 12345',
        email: 'anita.sharma@yahoo.com',
        targetClass: 'Grade 11 (PCM)',
        message: 'Looking for scholarship support based on Class 10 board results. Student secured 96.4%. Please contact regarding entrance tests.',
        status: 'Contacted',
        notes: 'Contacted Mrs. Sharma on 14th July. She was briefed about our entrance criteria and scheduled an offline campus tour.'
      }
    ];
    await Enquiry.insertMany(enquiries);
    console.log('[SEED] Seeded initial sample enquiries.');

    console.log('[SEED] Demo School data seeded successfully!');
  } catch (error) {
    console.error(`[SEED] Seeding error: ${error.message}`);
  }
};

// Check if run directly
if (require.main === module) {
  const dbUrl = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/school_cms';
  mongoose.connect(dbUrl)
    .then(async () => {
      await seedData();
      mongoose.connection.close();
    })
    .catch(err => {
      console.error('Database connection failed for seeding:', err);
    });
}

module.exports = seedData;
