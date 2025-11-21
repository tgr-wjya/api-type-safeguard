/**
 * Solving Gemini's test question for practicing my Interface skill.
 *
 * @author Tegar Wijaya Kusuma
 * @date 18 November 2025
 */

// Challenge 1: The User Profile (Easy)
interface Address {
  street: string;
  city: string;
  zipcode: string;
}

// Depending on the context, I think it's wise if-
// =We let the user to have a multiple addresses.
interface User {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
  address: Address[];
}

// In this case, I want the user to be able to have multiple address.
// It's probably easier to let it CRUD but this is an interface challenge.
// So, I need to show a good backend dev mindset here, too.
const user: User = {
  id: 742,
  username: "ThisGuyCrazy9021",
  email: "crazyguy@example.com",
  isActive: false,
  address: [
    { street: "Oak Street", city: "London", zipcode: "9037" },
    { street: "Elm Boulevard", city: "New York", zipcode: "6483" },
  ],
};
console.log("=== 1. The User Profile (Easy) ===");
// Learned this from Copilot since Bun/Node got a depth limit.
// And we're using `dir` to remove those limit.
console.dir(user, { depth: null });

// Challenge 2: The Blog Post (Medium)
interface Author {
  id: number;
  username: string;
}

interface Comment {
  commentId: string;
  user: string;
  text: string;
}

// We're only allowing one `Author` to interact with the BlogPost, the owner.
// Why? It's just so that they don't have access to it, duh.
// And of course `BlogPost` could have many comments.
interface BlogPost {
  postId: string;
  title: string;
  author: Author;
  comments: Comment[];
}

const post: BlogPost = {
  postId: "p-893",
  title: "HOW TO CRACK ADOBE PHOTOSHOP 2025!!!", // I'm just showing some humour here so please don't be angry.
  author: { id: 945, username: "Soini Helga" },
  comments: [
    {
      commentId: "p-340",
      user: "Evgenija Gallo",
      text: "This tutorial is garbage. Don't try it.",
    },
    {
      commentId: "c-666",
      user: "Henny Elona",
      text: "Thank You! I've been wanting to use Adobe Photoshop. Why is there a CMD showing up every time I'm starting my PC, though?",
    },
  ],
};
console.log("=== 2. The Blog Post (Medium) ===");
console.dir(post, { depth: null });

// Challenge 3: The Restaurant Menu (Hard)
// It looks complicated but actually easy to solve.
// `MenuCategory` here is an array, and inside it holds-
// - `MenuItem` which is also an array.
// Its probably best if I just show how it works.
interface MenuCategory {
  categoryName: string;
  items: MenuItem[];
}

interface MenuItem {
  id: string;
  name: string;
  price: number;
}

// Look, we're calling the `MenuCategory`. We don't need to call the `MenuItem` because-
// Its already included in the `MenuCategory` as an array.
// One restaurant could have multiple item menu and category of course.
interface Restaurant {
  restaurantName: string;
  location: string;
  menu: MenuCategory[];
}

// Let's test it to show how it really works.
const restaurant: Restaurant = {
  restaurantName: "CodeDev Jam Cafe",
  location: "Arkansas",
  menu: [
    {
      // See what I mean here? `MenuCategory` here is an array.
      categoryName: "Coffee",
      // So `MenuItem` is just an array inside an array. It's something like that,
      items: [
        { id: "c-149", name: "Caffè Latte", price: 15 },
        { id: "c-665", name: "Iced Latte", price: 16 },
      ],
    },
    {
      categoryName: "Pastries",
      items: [
        { id: "p-685", name: "Croissant", price: 18 },
        { id: "p-223", name: "Cinnamon roll", price: 20 },
      ],
    },
  ],
};
console.log("=== 3. The Restaurant Menu (Hard) ===");
// So basically, one category could have multiple menu item listed on it.
// Easy does it.
console.dir(restaurant, { depth: null });
