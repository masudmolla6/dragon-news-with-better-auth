import { Suspense } from "react";
import { getNewsDetailsById } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { FaEye } from "react-icons/fa";
import { IoIosStar } from "react-icons/io";

export const generateMetadata=async({params})=>{
    const {id}=await params;
    const news = await getNewsDetailsById(id);

    return {
        title:news.title,
        description: news.description,
    }
}

// 1) async content: params ekhane await hobe (Suspense er bhitore)
const NewsDetailsContent = async ({ params }) => {
  const { id } = await params;
  const news = await getNewsDetailsById(id);

  if (!news) {
    return (
      <h2 className="font-bold text-4xl text-center my-7">News not found!</h2>
    );
  }

  const authorName = news.author?.name || "Unknown author";
  const authorImg = news.author?.img;
  const newsTitle = news.title || "News image";

  return (
    <div className="max-w-4xl mx-auto my-8">
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          {/* Author info */}
          <div className="flex justify-between items-center bg-slate-200 p-4">
            <div className="flex gap-1 items-center">
              {authorImg ? (
                <Image
                  src={authorImg}
                  alt={authorName}
                  height={40}
                  width={40}
                  className="rounded-full"
                />
              ) : (
                <div className="h-10 w-10 rounded-full bg-slate-400" />
              )}
              <div>
                <h2 className="font-semibold">{authorName}</h2>
                <p className="text-xs">{news.author?.published_date}</p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <CiShare2 className="text-xl" />
              <CiBookmark className="text-xl" />
            </div>
          </div>

          <h2 className="card-title">{news.title}</h2>

          {news.image_url && (
            <figure>
              <Image
                src={news.image_url}
                alt={newsTitle}
                width={600}
                height={400}
                className="w-full h-auto"
                unoptimized
              />
            </figure>
          )}

          <p>{news.details}</p>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="flex items-center gap-2">
                <IoIosStar className="text-lg text-yellow-500" />
                {news.rating?.number}
              </h2>
              <h2 className="flex items-center gap-2">
                <FaEye className="text-lg" />
                {news.total_view}
              </h2>
            </div>

            <Link href={`/category/${news.category_id}`}>
              <button className="btn bg-purple-500 text-white">
                See other news for this category <BsArrowRight />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// 2) skeleton fallback
const NewsDetailsSkeleton = () => {
  return (
    <div className="max-w-4xl mx-auto my-8">
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          <div className="flex justify-between items-center bg-slate-200 p-4">
            <div className="flex gap-2 items-center">
              <div className="skeleton h-10 w-10 shrink-0 rounded-full" />
              <div className="space-y-2">
                <div className="skeleton h-4 w-28" />
                <div className="skeleton h-3 w-20" />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="skeleton h-5 w-5" />
              <div className="skeleton h-5 w-5" />
            </div>
          </div>

          <div className="skeleton h-6 w-3/4" />
          <div className="skeleton h-72 w-full" />

          <div className="space-y-2">
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-2/3" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-4">
              <div className="skeleton h-5 w-12" />
              <div className="skeleton h-5 w-12" />
            </div>
            <div className="skeleton h-10 w-60" />
          </div>
        </div>
      </div>
    </div>
  );
};

// 3) default export: sync, async na, tai params await hoy na
const NewsDetails = ({ params }) => {
  return (
    <Suspense fallback={<NewsDetailsSkeleton />}>
      <NewsDetailsContent params={params} />
    </Suspense>
  );
};

export default NewsDetails;