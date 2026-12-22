import { Suspense } from "react";
import LeftSideBar from "@/components/homepage/news/LeftSideBar";
import NewsCard from "@/components/homepage/news/NewsCard";
import RightSidebar from "@/components/homepage/news/RightSideBar";
import { getCategories, getNewsByCategoryId } from "@/lib/data";

const CategoryContent = async ({ params }) => {
  const { id } = await params;

  const categories = await getCategories();
  const news = await getNewsByCategoryId(id);

  return (
    <div className="grid grid-cols-8 gap-4 container mx-auto my-4">
      <div className="col-span-2">
        <LeftSideBar categories={categories} activeId={id} />
      </div>
      <div className="col-span-4">
        All News.
        <div className="space-y-4">
          {news.length > 0 ? (
            news.map((n) => <NewsCard key={n._id} news={n} />)
          ) : (
            <h2 className="font-bold text-4xl text-center my-7">
              NO news found!
            </h2>
          )}
        </div>
      </div>
      <div className="col-span-2">
        <RightSidebar />
      </div>
    </div>
  );
};

const NewsCategoryPage = ({ params }) => {
  return (
    <Suspense fallback={<p className="p-4 text-center">Loading...<span className="loading loading-spinner loading-xl"></span></p>}>
      <CategoryContent params={params} />
    </Suspense>
  );
};

export default NewsCategoryPage;