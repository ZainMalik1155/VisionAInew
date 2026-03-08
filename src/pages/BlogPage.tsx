import Layout from "@/components/layout/Layout";
import BlogSection from "@/components/home/BlogSection";

const BlogPage = () => {
  return (
    <Layout>
      <div className="pt-32">
        <BlogSection />
      </div>
    </Layout>
  );
};

export default BlogPage;
