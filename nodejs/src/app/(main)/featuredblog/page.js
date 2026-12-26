import PageSchema from "@/components/seo/PageSchema";
import FeaturedBlog from "@/components/homee/FeaturedBlog";

export const metadata = {
    title: "ENT Health Blog | Dr. D.S. Kushwah, ENT Surgeon in Delhi",
    description: "Explore featured ENT health insights and expert guidance from Dr. Dhirendra Singh Kushwah.",
    alternates: {
        canonical: "https://www.drdhirendrasinghkushwah.com/featuredblog",
    },
};

export default function FeaturedBlogPage() {
    return (
        <main className="min-h-screen pt-20 pb-12 bg-gray-50">
          <PageSchema path="/featuredblog" name="ENT Health Blog" type="CollectionPage" />
            <h1 className="sr-only">Featured ENT Health Blogs by Dr. (Prof.) Dhirendra Singh Kushwah</h1>
            <FeaturedBlog />
        </main>
    );
}