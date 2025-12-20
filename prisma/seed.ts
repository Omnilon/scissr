import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const tagNames = [
  'Outdoorsy',
  'Bookworm',
  'Tech',
  'Art',
  'Coffee',
  'Gym',
  'Homebody',
  'Traveler',
  'Gamer',
  'Entrepreneur',
  'Music',
  'Foodie',
  'Wellness',
  'Film',
  'Design',
  'Nature',
  'Urban',
  'Fashion',
  'Volunteer',
  'Cycling'
];

const names = [
  'Avery',
  'Jordan',
  'Riley',
  'Quinn',
  'Morgan',
  'Harper',
  'Sasha',
  'Drew',
  'Maya',
  'Ariana',
  'Noah',
  'Elliot',
  'Sky',
  'Rowan',
  'Emerson',
  'Sage',
  'Remy',
  'Parker',
  'Haven',
  'Reese',
  'Talia',
  'Cleo',
  'Zoe',
  'Nico',
  'Lena',
  'Jules',
  'Wren',
  'Casey',
  'Marlow',
  'Simone'
];

const cities = [
  'Brooklyn, NY',
  'Oakland, CA',
  'Austin, TX',
  'Seattle, WA',
  'Chicago, IL',
  'Portland, OR',
  'Denver, CO',
  'Atlanta, GA',
  'Boston, MA',
  'San Diego, CA',
  'Phoenix, AZ',
  'Miami, FL'
];

const bios = [
  'Designing calm spaces, one playlist at a time.',
  'Coffee first, then everything else.',
  'Quietly ambitious and always curious.',
  'Museum days, long walks, and gentle humor.',
  'Building a new chapter with intention.',
  'Tech by day, ceramics by night.',
  'Avid reader, even better listener.',
  'Warm heart, sharp boundaries.',
  'Sunrise runs and late-night documentaries.',
  'Trying new recipes and new horizons.',
  'Gentle, grounded, and ready for real connection.',
  'Creative thinker with a soft spot for dog photos.'
];

const photoPool = [
  '/avatars/grad-1.svg',
  '/avatars/grad-2.svg',
  '/avatars/grad-3.svg',
  '/avatars/grad-4.svg',
  '/avatars/grad-5.svg',
  '/avatars/grad-6.svg',
  '/avatars/grad-7.svg',
  '/avatars/grad-8.svg'
];

function randomItem<T>(list: T[]) {
  return list[Math.floor(Math.random() * list.length)];
}

function sample<T>(list: T[], count: number) {
  const copy = [...list];
  const result: T[] = [];
  for (let i = 0; i < count; i += 1) {
    const index = Math.floor(Math.random() * copy.length);
    result.push(copy.splice(index, 1)[0]);
  }
  return result;
}

async function main() {
  await prisma.profileTag.deleteMany();
  await prisma.photo.deleteMany();
  await prisma.contentFlag.deleteMany();
  await prisma.report.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversationMember.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.creditTransaction.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.hiddenProfile.deleteMany();
  await prisma.userBlock.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  await prisma.tag.createMany({
    data: tagNames.map((name) => ({ name, category: 'interest' }))
  });

  const tags = await prisma.tag.findMany();

  const permissionSeeds = [
    { role: 'SUPPORT', permission: 'VIEW_ADMIN_DASH' },
    { role: 'SUPPORT', permission: 'MANAGE_REPORTS' },
    { role: 'MODERATOR', permission: 'VIEW_ADMIN_DASH' },
    { role: 'MODERATOR', permission: 'MANAGE_REPORTS' },
    { role: 'MODERATOR', permission: 'MANAGE_USERS' },
    { role: 'MODERATOR', permission: 'VIEW_AUDIT_LOGS' },
    { role: 'ADMIN', permission: 'VIEW_ADMIN_DASH' },
    { role: 'ADMIN', permission: 'MANAGE_REPORTS' },
    { role: 'ADMIN', permission: 'MANAGE_USERS' },
    { role: 'ADMIN', permission: 'ISSUE_CREDITS' },
    { role: 'ADMIN', permission: 'MANAGE_ROLES' },
    { role: 'ADMIN', permission: 'VIEW_AUDIT_LOGS' }
  ];

  await prisma.rolePermission.createMany({
    data: permissionSeeds.map((item) => ({
      role: item.role,
      permission: item.permission
    }))
  });

  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'admin@scisr.local';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? 'admin1234!';
  const adminHash = await hash(adminPassword, 10);

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash: adminHash,
      role: "ADMIN",
      status: "ACTIVE",
      accepted18At: new Date(),
      lastLoginAt: new Date()
    }
  });

  const editorSeeds = [
    {
      email: process.env.SEED_EDITOR1_EMAIL ?? 'demo1@scisr.local',
      password: process.env.SEED_EDITOR1_PASSWORD ?? 'demo1234!'
    },
    {
      email: process.env.SEED_EDITOR2_EMAIL ?? 'demo2@scisr.local',
      password: process.env.SEED_EDITOR2_PASSWORD ?? 'demo1234!'
    },
    {
      email: process.env.SEED_EDITOR3_EMAIL ?? 'demo3@scisr.local',
      password: process.env.SEED_EDITOR3_PASSWORD ?? 'demo1234!'
    },
    {
      email: process.env.SEED_EDITOR4_EMAIL ?? 'demo4@scisr.local',
      password: process.env.SEED_EDITOR4_PASSWORD ?? 'demo1234!'
    }
  ];

  const editorProfiles = [
    {
      displayName: 'Noelle',
      age: 29,
      location: 'Brooklyn, NY',
      bio: 'Product designer, quiet mornings, bold ideas.',
      pronouns: 'she/her',
      lookingFor: "DATING"
    },
    {
      displayName: 'Sienna',
      age: 32,
      location: 'Oakland, CA',
      bio: 'Soft spoken, deeply curious, always up for a bookstore date.',
      pronouns: 'she/they',
      lookingFor: "FRIENDSHIP"
    },
    {
      displayName: 'Rae',
      age: 26,
      location: 'Austin, TX',
      bio: 'Founder energy with a grounded heart.',
      pronouns: 'they/she',
      lookingFor: "NETWORKING"
    },
    {
      displayName: 'Mira',
      age: 34,
      location: 'Seattle, WA',
      bio: 'Nature walks, film nights, and a lot of tea.',
      pronouns: 'she/her',
      lookingFor: "OPEN"
    }
  ];

  for (let i = 0; i < editorSeeds.length; i += 1) {
    const seed = editorSeeds[i];
    const profileData = editorProfiles[i];
    const passwordHash = await hash(seed.password, 10);

    const user = await prisma.user.upsert({
      where: { email: seed.email },
      update: {},
      create: {
        email: seed.email,
        passwordHash,
        role: "USER",
        status: "ACTIVE",
        accepted18At: new Date(),
        lastLoginAt: new Date()
      }
    });

    const profile = await prisma.profile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        displayName: profileData.displayName,
        age: profileData.age,
        bio: profileData.bio,
        pronouns: profileData.pronouns,
        location: profileData.location,
        lookingFor: profileData.lookingFor,
        verified: true,
        onlineStatus: "ONLINE",
        showOnlineStatus: true,
        showDistance: true,
        messagePolicy: "EVERYONE"
      }
    });

    await prisma.photo.createMany({
      data: [
        {
          profileId: profile.id,
          url: randomItem(photoPool),
          sortOrder: 0,
          userId: user.id
        }
      ]
    });

    const selectedTags = sample(tags, 4);
    await prisma.profileTag.createMany({
      data: selectedTags.map((tag) => ({ profileId: profile.id, tagId: tag.id }))
    });
  }

  const demoPasswordHash = await hash('scisr-demo', 10);
  const totalProfiles = 80;

  for (let i = 0; i < totalProfiles; i += 1) {
    const email = `user${i + 1}@scisr.local`;
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        passwordHash: demoPasswordHash,
        role: "USER",
        status: "ACTIVE",
        accepted18At: new Date(),
        lastLoginAt: new Date()
      }
    });

    const profile = await prisma.profile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        displayName: randomItem(names),
        age: 18 + (i % 28),
        bio: randomItem(bios),
        pronouns: Math.random() > 0.6 ? 'she/her' : null,
        location: Math.random() > 0.3 ? randomItem(cities) : null,
        lookingFor: randomItem([
          "FRIENDSHIP",
          "DATING",
          "NETWORKING",
          "OPEN"
        ]),
        verified: Math.random() > 0.7,
        onlineStatus: randomItem(["ONLINE", "IDLE", "OFFLINE"]),
        showOnlineStatus: true,
        showDistance: Math.random() > 0.2,
        messagePolicy: Math.random() > 0.85 ? "SAVED_ONLY" : "EVERYONE"
      }
    });

    const photos = sample(photoPool, 1 + (i % 2));
    await prisma.photo.createMany({
      data: photos.map((url, index) => ({
        profileId: profile.id,
        url,
        sortOrder: index,
        userId: user.id
      }))
    });

    const selectedTags = sample(tags, 3 + (i % 3));
    await prisma.profileTag.createMany({
      data: selectedTags.map((tag) => ({ profileId: profile.id, tagId: tag.id }))
    });
  }

  const allUsers = await prisma.user.findMany({
    include: { profile: true }
  });

  for (let i = 0; i < 6; i += 1) {
    const members = sample(allUsers, 2);
    const conversation = await prisma.conversation.create({ data: {} });
    await prisma.conversationMember.createMany({
      data: members.map((member) => ({ conversationId: conversation.id, userId: member.id }))
    });
    await prisma.message.createMany({
      data: [
        {
          conversationId: conversation.id,
          senderId: members[0].id,
          body: 'Hey there! Love your profile vibe.',
          createdAt: new Date()
        },
        {
          conversationId: conversation.id,
          senderId: members[1].id,
          body: 'Thank you! Want to swap playlists?',
          createdAt: new Date()
        }
      ]
    });
  }

  const reporters = sample(allUsers, 3);
  const targets = sample(allUsers, 3);

  for (let i = 0; i < reporters.length; i += 1) {
    await prisma.report.create({
      data: {
        reporterId: reporters[i].id,
        targetUserId: targets[i].id,
        reason: 'Harassment',
        notes: 'Sent repeated unsolicited messages.',
        status: i === 0 ? 'NEW' : 'TRIAGED'
      }
    });
  }

  const flaggedProfileId = targets[0].profile?.id;
  if (flaggedProfileId) {
    await prisma.contentFlag.create({
      data: {
        targetType: 'PROFILE_BIO',
        targetId: flaggedProfileId,
        reason: 'Inappropriate language',
        status: 'OPEN',
        reporterId: reporters[0].id,
        profileId: flaggedProfileId
      }
    });
  }

  await prisma.creditTransaction.create({
    data: {
      userId: allUsers[0].id,
      amount: 20,
      reason: 'Demo boost',
      actorAdminId: adminUser.id
    }
  });

  await prisma.auditLog.createMany({
    data: [
      {
        actorId: adminUser.id,
        action: 'SEED_INIT',
        targetType: 'System',
        targetId: 'seed',
        metadataJson: JSON.stringify({ message: 'Initial demo seed complete.' })
      },
      {
        actorId: adminUser.id,
        action: 'REPORT_TRIAGED',
        targetType: 'Report',
        targetId: 'demo',
        metadataJson: JSON.stringify({ outcome: 'Warning issued.' })
      }
    ]
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
