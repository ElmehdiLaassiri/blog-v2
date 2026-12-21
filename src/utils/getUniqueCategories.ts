import type { CollectionEntry } from "astro:content";
import { slugifyStr } from "./slugify";
import postFilter from "./postFilter";

interface Category {
  category: string; // slug
  categoryName: string; // display name
}

const getUniqueCategories = (posts: CollectionEntry<"blog">[]) => {
  const categories: Category[] = posts
    .filter(postFilter)
    .map(post => post.data.category)
    .filter((c): c is string => Boolean(c))
    .map(c => ({ category: slugifyStr(c), categoryName: c }))
    .filter(
      (value, index, self) =>
        self.findIndex(c => c.category === value.category) === index
    )
    .sort((a, b) => a.categoryName.localeCompare(b.categoryName));
  return categories;
};

export default getUniqueCategories;
