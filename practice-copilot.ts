/**
 * Solving Copilot's test question for practicing my Interface skill.
 *
 * @author Tegar Wijaya Kusuma
 * @date 18 November 2025
 */

// Challenge 1: Single-Level Nesting (Warmup)
// It turns out that I'm calling the profile interface as an array
// Explaining the previous error of TypeScript not recognizing `bio`
// Even though its clearly written.
interface User {
  id: number;
  username: string;
  profile: Profile;
}

// Nothing wrong here
interface Profile {
  bio: string;
  location: string;
}

// Test it again just to make sure.
const user: User = {
  id: 1,
  username: "tgr-wjya",
  profile: {
    bio: "Backend Engineer",
    location: "Indonesia",
  },
};
console.log("=== 1. Single-Level Nesting (Warmup) ===");
console.log(user);

// Challenge 2: Array of Simple Objects
interface Tag {
  id: number;
  name: string;
}

// This time, we're calling the tags manifest as an array because its an array.
interface BlogPost {
  id: number;
  title: string;
  tags: Tag[];
}

const post: BlogPost = {
  id: 1,
  title: "Breaking News!",
  tags: [
    // Use square brackets for when you're calling an array, don't forget that.
    { id: 1, name: "Viral" },
    { id: 2, name: "Crazy" },
  ],
};
console.log("=== 2. Array of Simple Objects ===");
console.log(post);

// Challenge 3: Two-Level Nesting (Object Inside Object)
interface Contact {
  email: string;
  phone: string;
}

interface Seller {
  id: number;
  name: string;
  contact: Contact;
}

// I should remember that interface only cares about the shape.
// We've already defined `Seller` as an object, so that should include
// `Contact` object without us referencing it again, DRY.
interface Product {
  id: number;
  name: string;
  price: number;
  seller: Seller;
}

// I was right, we could just define the `Contact` in the seller...
// Because we already tied phone object in the `Contact` interface!
const product: Product = {
  id: 1,
  name: "Duolingo 3000",
  price: 1200,
  seller: {
    id: 10,
    name: "Duolingo Store",
    contact: {
      email: "duolingo.store@gmail.com",
      phone: "+1289991212",
    },
  },
};
console.log("=== 3. Two-Level Nesting (Object Inside Object) ===");
console.log(product);

// Challenge 4: Array Inside Nested Object
interface Member {
  id: number;
  name: string;
  role: string;
}

// I clearly listed it as an array, so why is it not showing...
// ... the value and instead the object?
interface Team {
  name: string;
  members: Member[];
}

interface Project {
  id: number;
  title: string;
  team: Team;
}

// Why is the output of the member come out as an object and not an array?
// I'll have to investigate. =>
// Nothing wrong btw, its just Bun having a depth limit.
const project: Project = {
  id: 1,
  title: "Opti-Gear",
  team: {
    name: "Opti-Deliverence",
    members: [
      { id: 111, name: "Vance", role: "Frontend Engineer" },
      { id: 222, name: "Kevin", role: "Backend Engineer" },
    ],
  },
};
console.log("=== 4. Array Inside Nested Object ===");
// There's nothing wrong, I'm just paranoid.
// Let me just set the depth to allow Bun's to log nested objects.
// Uses `console.dir` for depth option. Null = unlimited.
console.log(project);

// Challenge 5. Artist in Song
interface Artist {
  id: number;
  name: string;
}

// I made the `Artist` interface to be an array here
// Since multiple `Artist` could collaborate in the same song.
interface Song {
  id: number;
  title: string;
  artist: Artist[];
}

// Same as Playlist, one playlist could have multiple songs.
interface Playlist {
  id: number;
  name: string;
  songs: Song[];
}

// So when we call it, we can just make them an array like this.
const playlist: Playlist = {
  id: 101,
  name: "When Coding",
  songs: [
    {
      id: 172,
      title: "Strategy (feat. Megan Thee Stalion)",
      artist: [
        // See? We can just call them like this.
        { id: 1287, name: "TWICE" },
        { id: 194, name: "Megan Thee Stalion" },
      ],
    },
    { id: 891, title: "BOP", artist: [{ id: 9813, name: "Dababy" }] }, // We could definitely define it as both an array and an object here but YAGNI ofc.
  ],
};
// I really, really got it now. I understand how interface works.
// This is easy, I can't believe I didn't grasp it at first.
console.log("=== 5. Artist in Song ===");
console.dir(playlist, { depth: null });
