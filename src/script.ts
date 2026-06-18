import { prisma } from "./lib/prisma";

async function main() {
  //   const user = await prisma.user.create({
  //     data: {
  //       name: "Alice3",
  //       email: "alice3@prisma.io",
  //       posts: {
  //         create: {
  //           title: "Hello World",
  //           content: "This is my first post!",
  //           published: true,
  //         },
  //       },
  //     },
  //     include:{
  //        posts:true
  //     }
  //   });

  const newPost = await prisma.post.create({
    data: {
      authorId: 4,
      title: "Hello world 2",
      content: "This is my second post as 3rd user",
      published: true,
    },
  });
  console.log("Created new post:", newPost);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
