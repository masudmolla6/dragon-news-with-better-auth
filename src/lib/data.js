import { cacheLife } from "next/cache";

export const getCategories = async () => {
  "use cache";
  cacheLife("hours");

  const res = await fetch(
    "https://openapi.programming-hero.com/api/news/categories",
  );
  const data = await res.json();
  return data.data;
};

export const getNewsByCategoryId = async (category_id) => {
  "use cache";
  cacheLife("minutes");

  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/category/${category_id}`,
  );
  const data = await res.json();
  return data.data;
};

export const getNewsDetailsById = async (news_id) => {
  "use cache";
  cacheLife("minutes");

  const res = await fetch(
    `https://openapi.programming-hero.com/api/news/${news_id}`,
  );
  const data = await res.json();
  return data.data[0];
};