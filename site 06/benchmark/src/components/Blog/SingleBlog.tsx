import { Blog } from "@/types/blog";
import Image from "next/image";
import Link from "next/link";

const SingleBlog = ({ blog }: { blog: Blog }) => {
  const { title, image, paragraph, author, tags, publishDate } = blog;
  return (
    <>
      <div className="group shadow-one hover:shadow-two dark:bg-dark dark:hover:shadow-gray-dark relative overflow-hidden rounded-xs bg-white duration-300">
        <Link
          href="/contact"
          className="relative block aspect-37/22 w-full"
        >
          <span className="bg-primary absolute top-6 right-6 z-20 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white capitalize">
            {tags[0]}
          </span>
          <Image src={image} alt="image" fill />
        </Link>
        <div className="p-6 sm:p-8 md:px-6 md:py-8 lg:p-8 xl:px-5 xl:py-8 2xl:p-8">
          <h3>
            <Link
              href="/contact"
              className="hover:text-primary dark:hover:text-primary mb-4 block text-xl font-bold text-black sm:text-2xl dark:text-white"
            >
              {title}
            </Link>
          </h3>
          <p className="text-body-color text-base font-medium">{paragraph}</p>
          <div className="border-body-color/10 mt-6 flex items-center justify-between border-t pt-4 dark:border-white/10">
            <p className="text-body-color text-sm">
              Company: <span className="text-dark font-medium dark:text-white">{author.name}</span>
            </p>
            <p className="text-body-color text-sm">
              Year: <span className="text-dark font-medium dark:text-white">{publishDate}</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleBlog;
